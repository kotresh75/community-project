#!/usr/bin/env python3
"""
C.R.E.A.M. - Community Renewable Energy Awareness and Management Portal
FastAPI Backend Application
Serves RESTful API routes under /api for the React (Vite) frontend.
"""

import os
import urllib.parse
import urllib.request
from contextlib import asynccontextmanager
from fastapi import FastAPI, Request
from fastapi.middleware.cors import CORSMiddleware
from fastapi.responses import JSONResponse, Response

from backend.database import init_db
from backend.router import handle_api_request


@asynccontextmanager
async def lifespan(app: FastAPI):
    init_db()
    yield


app = FastAPI(
    title="C.R.E.A.M. API",
    description="Community Renewable Energy Awareness & Management Portal REST API",
    version="2.0.0",
    lifespan=lifespan,
)

app.add_middleware(
    CORSMiddleware,
    allow_origins=[
        "http://localhost:5173",
        "http://127.0.0.1:5173",
        "http://localhost:4173",
        "http://127.0.0.1:4173",
    ],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)


@app.get("/api/tools/tts")
async def text_to_speech(text: str = "", lang: str = "en"):
    clean_text = text.strip()
    clean_lang = lang.strip() or "en"
    if not clean_text:
        return JSONResponse(status_code=422, content={"detail": "Text parameter is required"})

    try:
        encoded_text = urllib.parse.quote(clean_text[:250])
        tts_url = f"https://translate.google.com/translate_tts?ie=UTF-8&q={encoded_text}&tl={clean_lang}&client=tw-ob"
        req = urllib.request.Request(
            tts_url,
            headers={"User-Agent": "Mozilla/5.0 (X11; Linux x86_64) AppleWebKit/537.36"},
        )
        with urllib.request.urlopen(req, timeout=8) as resp:
            audio_bytes = resp.read()
        return Response(content=audio_bytes, media_type="audio/mpeg")
    except Exception as exc:
        return JSONResponse(status_code=500, content={"detail": f"TTS generation error: {exc}"})


@app.api_route("/api/{full_path:path}", methods=["GET", "POST", "PUT", "PATCH", "DELETE"])
async def api_dispatch(full_path: str, request: Request):
    query = {}
    for key, value in request.query_params.multi_items():
        query.setdefault(key, []).append(value)

    body = {}
    if request.method in {"POST", "PUT", "PATCH", "DELETE"}:
        try:
            parsed = await request.json()
            if isinstance(parsed, dict):
                body = parsed
        except Exception:
            body = {}

    headers = {k: v for k, v in request.headers.items()}
    # Normalize Authorization header casing for router.get_auth_user
    if "authorization" in headers and "Authorization" not in headers:
        headers["Authorization"] = headers["authorization"]

    status_code, payload = handle_api_request(
        request.method,
        f"/api/{full_path}",
        query,
        body,
        headers,
    )
    return JSONResponse(status_code=status_code, content=payload)
