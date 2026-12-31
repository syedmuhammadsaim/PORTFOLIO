# Saim AI Portfolio Assistant Backend (FastAPI + Google Gemini)

## Setup
1. Create a virtual environment and install dependencies:
   ```
   pip install -r requirements.txt
   ```
2. Copy `.env.example` to `.env` and set your Gemini key:
   ```
   GEMINI_API_KEY=your_actual_gemini_api_key
   ```
3. Run locally:
   ```
   uvicorn main:app --host 127.0.0.1 --port 8000
   ```

## Get a Gemini API key
Create one at https://aistudio.google.com/apikey (free tier available).

## Deployment
- Deploy this backend to any Python host (Render, Railway, Fly.io, etc.).
- Set `GEMINI_API_KEY` (and optionally `GEMINI_MODEL`, `ALLOWED_ORIGINS`) as environment variables in the host dashboard.
- Build the frontend with `VITE_CHATBOT_API_URL` pointing to the deployed backend URL.
- Never commit `.env`.

## Security
- The API key stays on the backend and is never sent to the browser.
- `.env` is gitignored.
