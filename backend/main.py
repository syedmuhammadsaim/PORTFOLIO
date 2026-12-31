"""FastAPI backend for the portfolio AI assistant."""

import os
import time
from collections import defaultdict, deque
from typing import Any

from dotenv import load_dotenv
load_dotenv()

from fastapi import FastAPI, HTTPException, Request
from fastapi.middleware.cors import CORSMiddleware
from pydantic import BaseModel, Field

from knowledge import SYSTEM_PROMPT, WHATSAPP_URL, fallback_answer, is_project_inquiry
from llm import active_provider, chat_completion

app = FastAPI(title="Saim AI Portfolio Assistant", version="1.0.0")

# CORS: allow portfolio origins (override via env)
ALLOWED_ORIGINS = os.getenv("ALLOWED_ORIGINS", "*").split(",")
app.add_middleware(
    CORSMiddleware,
    allow_origins=[o.strip() for o in ALLOWED_ORIGINS],
    allow_credentials=False,
    allow_methods=["GET", "POST"],
    allow_headers=["*"],
)

# Simple in-memory rate limiter: 20 requests per minute per IP.
RATE_LIMIT = int(os.getenv("RATE_LIMIT_PER_MIN", "20"))
_buckets: dict[str, deque] = defaultdict(deque)


def _check_rate_limit(ip: str) -> None:
    now = time.time()
    window = _buckets[ip]
    while window and window[0] < now - 60:
        window.popleft()
    if len(window) >= RATE_LIMIT:
        raise HTTPException(status_code=429, detail="Too many requests. Please try again later.")
    window.append(now)


class ChatMessage(BaseModel):
    role: str = Field(..., pattern="^(user|assistant)$")
    content: str = Field(..., min_length=1, max_length=2000)


class ChatRequest(BaseModel):
    message: str = Field(..., min_length=1, max_length=2000)
    history: list[ChatMessage] = Field(default_factory=list)


class ChatResponse(BaseModel):
    reply: str
    whatsapp_url: str | None = None
    provider: str


@app.get("/api/health")
async def health():
    return {"status": "ok", "provider": active_provider()}


@app.post("/api/chat", response_model=ChatResponse)
async def chat(req: ChatRequest, request: Request):
    _check_rate_limit(request.client.host if request.client else "unknown")

    user_text = req.message.strip()
    history = [{"role": m.role, "content": m.content} for m in req.history[-10:]]

    whatsapp_url = WHATSAPP_URL if is_project_inquiry(user_text) else None

    provider = active_provider()
    if provider != "none":
        try:
            reply = await chat_completion(SYSTEM_PROMPT, history + [{"role": "user", "content": user_text}])
            if not reply:
                reply = fallback_answer(user_text)
        except RuntimeError:
            reply = "The assistant is temporarily unavailable. Please try again in a moment or contact Saim directly."
            provider = "fallback"
        except Exception:
            from knowledge import is_roman_urdu
            reply = ("Assistant abhi thodi der ke liye band hai. Dobara koshish karein ya Saim se seedha WhatsApp par rabta karein."
                     if is_roman_urdu(user_text)
                     else "The assistant is temporarily unavailable. Please try again in a moment or contact Saim directly.")
            provider = "fallback"
    else:
        reply = fallback_answer(user_text)
        provider = "fallback"

    return ChatResponse(reply=reply, whatsapp_url=whatsapp_url, provider=provider)
