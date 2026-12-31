import React from 'react';

const INLINE_RE = /(\[[^\]]+\]\(https?:\/\/[^)\s]+\)|\*\*[^*]+\*\*|https?:\/\/[^\s<>()]+)/g;

function renderLink(url, label, key) {
  return (
    <a key={key} href={url} target="_blank" rel="noopener noreferrer" title={url}>
      {label}
    </a>
  );
}

function renderInline(text) {
  return text.split(INLINE_RE).filter(Boolean).map((token, i) => {
    if (/^\*\*[^*]+\*\*$/.test(token)) {
      return <strong key={i}>{token.slice(2, -2)}</strong>;
    }
    const mdLink = token.match(/^\[([^\]]+)\]\((https?:\/\/[^)\s]+)\)$/);
    if (mdLink) {
      return renderLink(mdLink[2], mdLink[1], i);
    }
    if (/^https?:\/\//.test(token)) {
      let url = token;
      let trail = '';
      const m = url.match(/[.,;:!?)\]]+$/);
      if (m) {
        trail = m[0];
        url = url.slice(0, -trail.length);
      }
      return (
        <React.Fragment key={i}>
          {renderLink(url, url.replace(/^https?:\/\//, '').replace(/\/$/, ''), `a-${i}`)}
          {trail}
        </React.Fragment>
      );
    }
    return <React.Fragment key={i}>{token}</React.Fragment>;
  });
}

export function formatMessage(text) {
  const lines = String(text || '').split('\n');
  const out = [];
  let list = null;
  let key = 0;

  const flushList = () => {
    if (list && list.length) {
      out.push(
        <ul className="chatbot-list" key={`ul-${key++}`}>
          {list.map((item, i) => <li key={i}>{renderInline(item)}</li>)}
        </ul>
      );
    }
    list = null;
  };

  for (const raw of lines) {
    const trimmed = raw.trim();
    if (!trimmed) {
      flushList();
      continue;
    }
    const bullet = trimmed.match(/^[-*\u2022]\s+(.*)$/);
    if (bullet) {
      if (!list) list = [];
      list.push(bullet[1]);
      continue;
    }
    flushList();
    const heading = trimmed.match(/^#{1,4}\s+(.*)$/);
    if (heading) {
      out.push(<div className="chatbot-heading" key={key++}>{renderInline(heading[1].replace(/\*\*/g, ''))}</div>);
      continue;
    }
    const boldHeading = trimmed.match(/^\*\*([^*]+)\*\*:?$/);
    if (boldHeading) {
      out.push(<div className="chatbot-heading" key={key++}>{renderInline(boldHeading[1])}</div>);
      continue;
    }
    if (trimmed.endsWith(':') && trimmed.length < 60 && !trimmed.includes('http') && !trimmed.includes('**') && !trimmed.includes('[')) {
      out.push(<div className="chatbot-heading" key={key++}>{renderInline(trimmed.slice(0, -1))}</div>);
      continue;
    }
    out.push(<p className="chatbot-para" key={key++}>{renderInline(trimmed)}</p>);
  }
  flushList();
  return out;
}
