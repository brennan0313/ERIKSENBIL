#!/usr/bin/env python3
"""Small helper script to serve the Eriksen Bil site from the correct directory."""
from __future__ import annotations

import argparse
import contextlib
import http.server
import os
import socket
import socketserver
import sys
from pathlib import Path


def parse_args() -> argparse.Namespace:
    parser = argparse.ArgumentParser(
        description="Start a simple HTTP server that always serves this project root."
    )
    parser.add_argument(
        "port",
        type=int,
        nargs="?",
        default=8000,
        help="Port to bind the development server on (default: 8000).",
    )
    return parser.parse_args()


class QuietHTTPRequestHandler(http.server.SimpleHTTPRequestHandler):
    """HTTP handler that silences noisy logging."""

    def log_message(self, format: str, *args: object) -> None:  # noqa: D401
        """Override to reduce terminal noise."""
        pass


def main() -> int:
    args = parse_args()
    project_root = Path(__file__).resolve().parent
    os.chdir(project_root)

    handler = QuietHTTPRequestHandler

    try:
        with socketserver.TCPServer(("0.0.0.0", args.port), handler) as httpd:
            host = socket.gethostname()
            print("Serving Eriksen Bil at http://{}:{}/".format(host, args.port))
            print("Press Ctrl+C to stop the server.")
            httpd.serve_forever()
    except OSError as exc:
        print(f"Failed to bind to port {args.port}: {exc}", file=sys.stderr)
        return 1
    except KeyboardInterrupt:
        print("\nServer stopped.")
        return 0

    return 0


if __name__ == "__main__":
    with contextlib.suppress(SystemExit):
        sys.exit(main())
