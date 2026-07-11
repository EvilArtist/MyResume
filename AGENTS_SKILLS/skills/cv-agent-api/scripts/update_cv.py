#!/usr/bin/env python3
"""Update an existing resume."""

from __future__ import annotations

import argparse
import os
import sys

SCRIPT_DIR = os.path.dirname(os.path.abspath(__file__))
sys.path.insert(0, SCRIPT_DIR)

from cv_client import api_request, dump_json, load_json_arg, resolve_base_url, resolve_token


def main() -> None:
    parser = argparse.ArgumentParser(description="Update a CV resume")
    parser.add_argument("id", help="Resume ID")
    parser.add_argument(
        "--payload",
        required=True,
        help="Update payload JSON file with any of: name, cvData, themeConfig",
    )
    parser.add_argument("--token", help="Agent token (or use CV_AGENT_TOKEN)")
    parser.add_argument("--base-url", help="API base URL (or use CV_API_BASE_URL)")
    args = parser.parse_args()

    token = resolve_token(args.token)
    base_url = resolve_base_url(args.base_url)
    body = load_json_arg(args.payload)

    result = api_request(
        "PATCH",
        f"/api/cvs/{args.id}",
        token=token,
        base_url=base_url,
        body=body,
    )
    dump_json(result)


if __name__ == "__main__":
    main()
