"""LLM provider integration (Gemini, Groq, OpenRouter)."""

import os
import httpx

GEMINI_KEY = os.getenv("GEMINI_API_KEY", "").strip()
GROQ_KEY = os.getenv("GROQ_API_KEY", "").strip()
OPENROUTER_KEY = os.getenv("OPENROUTER_API_KEY", "").strip()

# Prefer the first available provider.
def active_provider() -> str:
    if GEMINI_KEY:
        return "gemini"
    if GROQ_KEY:
        return "groq"
    if OPENROUTER_KEY:
        return "openrouter"
    return "none"


async def chat_completion(system_prompt: str, messages: list[dict]) -> str:
    provider = active_provider()
    if provider == "none":
        return None  # signal fallback

    full_messages = [{"role": "system", "content": system_prompt}] + messages

    if provider == "gemini":
        url = "https://generativelanguage.googleapis.com/v1beta/openai/chat/completions"
        headers = {"Authorization": f"Bearer {GEMINI_KEY}", "Content-Type": "application/json"}
        payload = {"model": os.getenv("GEMINI_MODEL", "gemini-2.0-flash"), "messages": full_messages, "temperature": 0.4, "max_tokens": 400}
    elif provider == "groq":
        url = "https://api.groq.com/openai/v1/chat/completions"
        headers = {"Authorization": f"Bearer {GROQ_KEY}", "Content-Type": "application/json"}
        payload = {"model": os.getenv("GROQ_MODEL", "llama-3.3-70b-versatile"), "messages": full_messages, "temperature": 0.4, "max_tokens": 400}
    else:
        url = "https://openrouter.ai/api/v1/chat/completions"
        headers = {"Authorization": f"Bearer {OPENROUTER_KEY}", "Content-Type": "application/json"}
        payload = {"model": os.getenv("OPENROUTER_MODEL", "meta-llama/llama-3.3-70b-instruct:free"), "messages": full_messages, "temperature": 0.4, "max_tokens": 400}

    async with httpx.AsyncClient(timeout=30.0) as client:
        r = await client.post(url, json=payload, headers=headers)
        r.raise_for_status()
        data = r.json()
        return data["choices"][0]["message"]["content"].strip()
