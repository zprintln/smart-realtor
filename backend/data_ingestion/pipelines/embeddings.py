import os
from typing import Iterable
import httpx

# Prefer Friendli AI if FRIENDLI_* is set; otherwise fall back to OpenAI-compatible defaults
FRIENDLI_API_BASE = os.environ.get("FRIENDLI_API_BASE") or "https://api.friendli.ai/v1"
FRIENDLI_API_KEY = os.environ.get("FRIENDLI_API_KEY")
OPENAI_API_BASE = os.environ.get("OPENAI_API_BASE", "https://api.openai.com/v1")
OPENAI_API_KEY = os.environ.get("OPENAI_API_KEY")


def _resolve_base_and_key() -> tuple[str, str]:
    if FRIENDLI_API_KEY:
        return FRIENDLI_API_BASE, FRIENDLI_API_KEY
    if not OPENAI_API_KEY:
        raise RuntimeError("OPENAI_API_KEY or FRIENDLI_API_KEY must be set")
    return OPENAI_API_BASE, OPENAI_API_KEY


def _auth_headers(api_key: str) -> dict:
    return {"Authorization": f"Bearer {api_key}", "Content-Type": "application/json"}


def embed_texts(texts: list[str], model: str, batch_size: int = 128) -> list[list[float]]:
    """Create embeddings against an OpenAI-compatible endpoint.

    - Uses FRIENDLI_* env vars if present (preferred)
    - Otherwise uses OPENAI_* env vars
    """
    api_base, api_key = _resolve_base_and_key()
    vectors: list[list[float]] = []
    client = httpx.Client(base_url=api_base, headers=_auth_headers(api_key), timeout=60)
    try:
        for i in range(0, len(texts), batch_size):
            batch = texts[i:i+batch_size]
            resp = client.post("/embeddings", json={"model": model, "input": batch})
            resp.raise_for_status()
            data = resp.json()["data"]
            vectors.extend([d["embedding"] for d in data])
    finally:
        client.close()
    return vectors


def embed_frame_column(df, col: str, model: str):
    texts = df[col].astype(str).tolist()
    vectors = embed_texts(texts, model=model)
    return vectors


def with_retry_and_backoff(fn):
    # Placeholder: add retry logic later
    return fn
