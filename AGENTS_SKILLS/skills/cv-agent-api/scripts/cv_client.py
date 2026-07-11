#!/usr/bin/env python3
"""Shared HTTP client for the CV Builder agent API."""

from __future__ import annotations

import json
import os
import urllib.error
import urllib.request
from typing import Any

DEFAULT_BASE_URL = "http://localhost:3000"


def resolve_token(explicit_token: str | None = None) -> str:
    if explicit_token:
        return explicit_token.strip()

    env_token = os.environ.get("CV_AGENT_TOKEN")
    if env_token:
        return env_token.strip()

    token_file = os.environ.get("CV_AGENT_TOKEN_FILE")
    if token_file and os.path.isfile(token_file):
        with open(token_file, encoding="utf-8") as handle:
            return handle.read().strip()

    for path in (".cv-agent-token", os.path.expanduser("~/.cv-agent-token")):
        if os.path.isfile(path):
            with open(path, encoding="utf-8") as handle:
                return handle.read().strip()

    raise SystemExit(
        "Missing agent token. Set CV_AGENT_TOKEN, pass --token, or save the token to .cv-agent-token"
    )


def resolve_base_url(explicit: str | None = None) -> str:
    if explicit:
        return explicit.rstrip("/")
    return os.environ.get("CV_API_BASE_URL", DEFAULT_BASE_URL).rstrip("/")


def api_request(
    method: str,
    path: str,
    *,
    token: str,
    base_url: str,
    body: dict[str, Any] | None = None,
) -> Any:
    url = f"{base_url}{path}"
    headers = {
        "Authorization": f"Bearer {token}",
        "Accept": "application/json",
    }
    payload = None
    if body is not None:
        payload = json.dumps(body).encode("utf-8")
        headers["Content-Type"] = "application/json"

    request = urllib.request.Request(
        url,
        data=payload,
        headers=headers,
        method=method,
    )

    try:
        with urllib.request.urlopen(request) as response:
            raw = response.read().decode("utf-8")
            return json.loads(raw) if raw else None
    except urllib.error.HTTPError as error:
        detail = error.read().decode("utf-8")
        try:
            message = json.loads(detail).get("message", detail)
        except json.JSONDecodeError:
            message = detail or error.reason
        raise SystemExit(f"HTTP {error.code}: {message}") from error


def load_json_arg(value: str) -> dict[str, Any]:
    if value == "-":
        return json.load(os.sys.stdin)
    with open(value, encoding="utf-8") as handle:
        return json.load(handle)


def dump_json(data: Any) -> None:
    json.dump(data, os.sys.stdout, indent=2, ensure_ascii=False)
    os.sys.stdout.write("\n")
