#!/usr/bin/env python3
"""Create a new resume."""

from __future__ import annotations

import argparse
import os
import sys

SCRIPT_DIR = os.path.dirname(os.path.abspath(__file__))
sys.path.insert(0, SCRIPT_DIR)

from cv_client import api_request, dump_json, load_json_arg, resolve_base_url, resolve_token

DEFAULT_THEME = os.path.join(SCRIPT_DIR, "templates", "default_theme.json")
DEFAULT_CV_DATA = os.path.join(SCRIPT_DIR, "templates", "empty_cv_data.json")


def main() -> None:
    parser = argparse.ArgumentParser(description="Create a CV resume")
    parser.add_argument("--name", help="Resume display name")
    parser.add_argument(
        "--payload",
        help="Full create payload JSON file (overrides --name, --cv-data, --theme)",
    )
    parser.add_argument(
        "--cv-data",
        default=DEFAULT_CV_DATA,
        help=f"cvData JSON file (default: {DEFAULT_CV_DATA})",
    )
    parser.add_argument(
        "--theme",
        default=DEFAULT_THEME,
        help=f"themeConfig JSON file (default: {DEFAULT_THEME})",
    )
    parser.add_argument("--profile-id", help="Optional profile ID to link")
    parser.add_argument("--token", help="Agent token (or use CV_AGENT_TOKEN)")
    parser.add_argument("--base-url", help="API base URL (or use CV_API_BASE_URL)")
    args = parser.parse_args()

    if not args.payload and not args.name:
        parser.error("--name is required unless --payload is provided")

    token = resolve_token(args.token)
    base_url = resolve_base_url(args.base_url)

    if args.payload:
        body = load_json_arg(args.payload)
    else:
        body = {
            "name": args.name,
            "cvData": load_json_arg(args.cv_data),
            "themeConfig": load_json_arg(args.theme),
        }
        if args.profile_id:
            body["profileId"] = args.profile_id

    result = api_request(
        "POST",
        "/api/cvs",
        token=token,
        base_url=base_url,
        body=body,
    )
    dump_json(result)


if __name__ == "__main__":
    main()
