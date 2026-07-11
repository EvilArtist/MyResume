#!/usr/bin/env python3
"""Get full resume details as JSON."""

from __future__ import annotations

import argparse
import os
import sys

SCRIPT_DIR = os.path.dirname(os.path.abspath(__file__))
sys.path.insert(0, SCRIPT_DIR)

from cv_client import api_request, dump_json, resolve_base_url, resolve_token


def main() -> None:
    parser = argparse.ArgumentParser(description="Get a CV resume by ID")
    parser.add_argument("id", help="Resume ID")
    parser.add_argument("--token", help="Agent token (or use CV_AGENT_TOKEN)")
    parser.add_argument("--base-url", help="API base URL (or use CV_API_BASE_URL)")
    args = parser.parse_args()

    token = resolve_token(args.token)
    base_url = resolve_base_url(args.base_url)
    result = api_request(
        "GET",
        f"/api/cvs/{args.id}",
        token=token,
        base_url=base_url,
    )
    dump_json(result)


if __name__ == "__main__":
    main()
