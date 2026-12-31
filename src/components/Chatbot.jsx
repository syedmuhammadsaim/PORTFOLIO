import React, { useState, useRef, useEffect } from 'react';
import { localAnswer, isProjectInquiry as checkProjectInquiry, WHATSAPP_URL } from '../utils/assistantFallback.js';
import { formatMessage } from '../utils/formatMessage.jsx';

const API_BASE = (import.meta.env.VITE_CHATBOT_API_URL || 'http://127.0.0.1:8000').replace(/\/$/, '');

const SUGGESTED = [
  "What are Saim's main skills?",
  'Tell me about NGEOS',
  'What projects has Saim built?',
  'What is his education?',
  'How can I contact Saim?',
];

function fmtTime(d) {
  return d.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });
}

const STORAGE_KEY = 'saim-chat-history-v1';
const STORAGE_SCROLL = 'saim-chat-scroll-v1';

function loadScroll() {
  try {
    const raw = window.localStorage.getItem(STORAGE_SCROLL);
    if (raw === null) return null;
    const n = Number(raw);
    return Number.isFinite(n) && n >= 0 ? n : null;
  } catch {
    return null;
  }
}

function saveScroll(top) {
  try {
    window.localStorage.setItem(STORAGE_SCROLL, String(Math.max(0, Math.round(top))));
  } catch {
    // storage can be full or disabled
  }
}

const DEFAULT_MESSAGES = [
  { role: 'assistant', text: "Hi! I'm the Saim AI Portfolio Assistant. Ask me anything about his skills, projects or development experience.", time: new Date(), whatsapp: false },
];

function loadMessages() {
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    if (!raw) return DEFAULT_MESSAGES;
    const saved = JSON.parse(raw);
    if (!Array.isArray(saved) || saved.length === 0) return DEFAULT_MESSAGES;
    return saved
      .filter(m => m && (m.role === 'user' || m.role === 'assistant') && typeof m.text === 'string')
      .map(m => ({ role: m.role, text: m.text, time: new Date(m.time || Date.now()), whatsapp: !!m.whatsapp }));
  } catch {
    return DEFAULT_MESSAGES;
  }
}

export default function Chatbot() {
  const [open, setOpen] = useState(false);
  const [messages, setMessages] = useState(loadMessages);
  const [input, setInput] = useState('');
  const [typing, setTyping] = useState(false);
  const scrollRef = useRef(null);
  const savedScrollRef = useRef(loadScroll());
  const saveRafRef = useRef(0);
  const inputRef = useRef(null);

  useEffect(() => {
    try {
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(messages.slice(-100)));
    } catch {
      // storage can be full or disabled; chat still works in memory
    }
  }, [messages]);

  // New messages and the typing bubble always scroll to the newest message.
  useEffect(() => {
    const el = scrollRef.current;
    if (!open || !el) return;
    el.scrollTop = el.scrollHeight;
    savedScrollRef.current = el.scrollTop;
    saveScroll(el.scrollTop);
  }, [messages, typing]);

  // On open: lock the page scroll, focus the input, and restore the exact
  // scroll position where the user left the chat (also after a page reload).
  useEffect(() => {
    const root = document.documentElement;
    if (!open) return undefined;
    const prevOverflow = root.style.overflow;
    root.style.overflow = 'hidden';
    if (inputRef.current) inputRef.current.focus();

    const restore = () => {
      const el = scrollRef.current;
      if (!el) return;
      const target = savedScrollRef.current;
      const max = Math.max(0, el.scrollHeight - el.clientHeight);
      el.scrollTop = target === null ? max : Math.min(target, max);
    };

    restore();
    const raf1 = window.requestAnimationFrame(restore);
    const raf2 = window.requestAnimationFrame(() => window.requestAnimationFrame(restore));
    const timer = window.setTimeout(restore, 200);

    return () => {
      root.style.overflow = prevOverflow;
      window.cancelAnimationFrame(raf1);
      window.cancelAnimationFrame(raf2);
      window.clearTimeout(timer);
    };
  }, [open]);

  useEffect(() => () => window.cancelAnimationFrame(saveRafRef.current), []);

  const onMessagesScroll = (e) => {
    const top = e.currentTarget.scrollTop;
    savedScrollRef.current = top;
    window.cancelAnimationFrame(saveRafRef.current);
    saveRafRef.current = window.requestAnimationFrame(() => saveScroll(top));
  };

  const isProjectInquiry = (text) => checkProjectInquiry(text);

  const send = async (text) => {
    const msg = (text || input).trim();
    if (!msg || typing) return;
    setInput('');
    const userMsg = { role: 'user', text: msg, time: new Date(), whatsapp: false };
    setMessages(prev => [...prev, userMsg]);
    setTyping(true);
    try {
      const history = messages.filter(m => m.role === 'user' || m.role === 'assistant').map(m => ({ role: m.role, content: m.text }));
      const controller = new AbortController();
      const timeout = window.setTimeout(() => controller.abort(), 12000);
      let res;
      try {
        res = await fetch(`${API_BASE}/api/chat`, {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({ message: msg, history }),
          signal: controller.signal,
        });
      } finally {
        window.clearTimeout(timeout);
      }
      if (!res.ok) throw new Error('bad response');
      const data = await res.json();
      const showWhatsapp = !!(data.whatsapp_url) || isProjectInquiry(msg);
      setMessages(prev => [...prev, { role: 'assistant', text: data.reply || 'Sorry, I could not answer that.', time: new Date(), whatsapp: showWhatsapp }]);
    } catch (e) {
      const fallbackText = localAnswer(msg);
      const showWhatsapp = isProjectInquiry(msg) || /whatsapp/i.test(fallbackText);
      setMessages(prev => [...prev, { role: 'assistant', text: fallbackText, time: new Date(), whatsapp: showWhatsapp }]);
    } finally {
      setTyping(false);
    }
  };

  const onKey = (e) => {
    if (e.key === 'Enter' && !e.shiftKey) { e.preventDefault(); send(); }
  };

  return (
    <>
      <button className="chatbot-toggle" type="button" aria-label="Open chat" onClick={() => setOpen(o => !o)}>
        <i className={`bi ${open ? 'bi-x-lg' : 'bi-robot'}`}></i>
      </button>
      {open && (
        <div className="chatbot-window" role="dialog" aria-label="Saim AI Portfolio Assistant">
          <div className="chatbot-header">
            <div className="chatbot-header-info">
              <span className="chatbot-avatar"><i className="bi bi-robot"></i></span>
              <div>
                <div className="chatbot-title">Saim AI Portfolio Assistant</div>
                <div className="chatbot-status">Online</div>
              </div>
            </div>
            <button className="chatbot-close" type="button" aria-label="Close chat" onClick={() => setOpen(false)}>
              <i className="bi bi-x-lg"></i>
            </button>
          </div>
          <div
            className="chatbot-messages"
            ref={scrollRef}
            onScroll={onMessagesScroll}
          >
            {messages.map((m, i) => (
              <div key={i} className={`chatbot-msg ${m.role}`}>
                <div className="chatbot-bubble">
                  <div className="chatbot-text">{m.role === 'assistant' ? formatMessage(m.text) : m.text}</div>
                  {m.role === 'assistant' && m.whatsapp && (
                    <a className="chatbot-wa-btn" href={WHATSAPP_URL} target="_blank" rel="noopener noreferrer">
                      <i className="bi bi-whatsapp"></i> Contact Me on WhatsApp
                    </a>
                  )}
                </div>
                <div className="chatbot-time">{fmtTime(m.time)}</div>
              </div>
            ))}
            {typing && (
              <div className="chatbot-msg assistant">
                <div className="chatbot-bubble">
                  <div className="chatbot-typing"><span></span><span></span><span></span></div>
                </div>
              </div>
            )}
          </div>
          <div className="chatbot-suggestions">
            {SUGGESTED.map((q, i) => (
              <button key={i} type="button" className="chatbot-suggest" onClick={() => send(q)} disabled={typing}>{q}</button>
            ))}
          </div>
          <div className="chatbot-input-row">
            <input
              ref={inputRef}
              type="text"
              className="chatbot-input"
              placeholder="Ask about skills, projects..."
              value={input}
              onChange={e => setInput(e.target.value)}
              onKeyDown={onKey}
              disabled={typing}
            />
            <button type="button" className="chatbot-send" onClick={() => send()} disabled={typing || !input.trim()} aria-label="Send">
              <i className="bi bi-send-fill"></i>
            </button>
          </div>
        </div>
      )}
    </>
  );
}
