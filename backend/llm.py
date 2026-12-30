"""Google Gemini integration for the portfolio assistant."""

import asyncio
import os
from typing import Any

from dotenv import load_dotenv
from google import genai
from google.genai import types
from google.genai.errors import ClientError, ServerError

load_dotenv()

GEMINI_API_KEY = os.getenv("GEMINI_API_KEY", "").strip()
GEMINI_MODEL = os.getenv("GEMINI_MODEL", "gemini-3.5-flash-lite").strip()

_client = genai.Client(api_key=GEMINI_API_KEY) if GEMINI_API_KEY else None


def active_provider() -> str:
    return "gemini" if _client is not None else "none"


def _to_contents(messages: list[dict]) -> list[types.Content]:
    out = []
    for m in messages:
        role = "user" if m["role"] == "user" else "model"
        out.append(types.Content(role=role, parts=[types.Part(text=m["content"])]))
    return out


async def chat_completion(system_prompt: str, messages: list[dict]) -> str:
    if _client is None:
        raise RuntimeError("Gemini API key is not configured.")

    contents = _to_contents(messages)
    config = types.GenerateContentConfig(
        system_instruction=system_prompt,
        temperature=0.4,
        max_output_tokens=400,
    )

    try:
        response = await asyncio.wait_for(
            _client.aio.models.generate_content(
                model=GEMINI_MODEL,
                contents=contents,
                config=config,
            ),
            timeout=25.0,
        )
    except asyncio.TimeoutError:
        raise RuntimeError("Gemini request timed out.")
    except ClientError as e:
        status = getattr(e, "code", None)
        if status == 401 or status == 403:
            raise RuntimeError("Invalid Gemini API key.")
        if status == 429:
            raise RuntimeError("Gemini rate limit reached. Please try again later.")
        raise RuntimeError(f"Gemini client error: {status}")
    except ServerError as e:
        raise RuntimeError("Gemini service is temporarily unavailable.")
    except Exception:
        raise RuntimeError("Gemini request failed.")

    text = getattr(response, "text", None)
    if not text:
        raise RuntimeError("Empty response from Gemini.")
    return text.strip()
