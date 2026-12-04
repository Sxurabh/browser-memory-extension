#!/usr/bin/env python3
"""Register the Browser Memory Native Messaging host for Chrome or Brave on macOS."""

from __future__ import annotations

import argparse
import json
import re
import shlex
import sys
from pathlib import Path

HOST_NAME = "com.browsermemory.hermes"


def main() -> int:
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument("--browser", choices=["brave", "chrome"], required=True)
    parser.add_argument("--extension-id", action="append", required=True, help="32-character ID shown on the extension details page; repeat for dev and production builds")
    args = parser.parse_args()
    if any(not re.fullmatch(r"[a-p]{32}", extension_id) for extension_id in args.extension_id):
        parser.error("every extension ID must be 32 lowercase letters from a through p")

    home = Path.home()
    if args.browser == "brave":
        base = home / "Library" / "Application Support" / "BraveSoftware" / "Brave-Browser"
    else:
        base = home / "Library" / "Application Support" / "Google" / "Chrome"
    manifest_dir = base / "NativeMessagingHosts"
    manifest_dir.mkdir(mode=0o700, parents=True, exist_ok=True)
    project_root = Path(__file__).resolve().parent.parent
    host_path = project_root / "bridge" / "native_host.py"
    try:
        host_path.chmod(0o700)
    except OSError:
        pass
    launcher_path = home / "Library" / "Application Support" / "BrowserMemory" / "native-host.sh"
    launcher_path.parent.mkdir(mode=0o700, parents=True, exist_ok=True)
    launcher_path.write_text(
        "#!/bin/sh\nexec " + shlex.quote(sys.executable) + " " + shlex.quote(str(host_path)) + " \"$@\"\n",
        encoding="utf-8",
    )
    launcher_path.chmod(0o700)
    manifest_path = manifest_dir / f"{HOST_NAME}.json"
    manifest = {
        "name": HOST_NAME,
        "description": "Read-only local handoff from Browser Memory to Hermes",
        "path": str(launcher_path),
        "type": "stdio",
        "allowed_origins": [f"chrome-extension://{extension_id}/" for extension_id in sorted(set(args.extension_id))],
    }
    manifest_path.write_text(json.dumps(manifest, indent=2) + "\n", encoding="utf-8")
    manifest_path.chmod(0o600)
    print(f"Installed {HOST_NAME} for {args.browser}:")
    print(f"  {manifest_path}")
    print(f"Extension IDs: {', '.join(sorted(set(args.extension_id)))}")
    print("Restart the browser so it discovers the host registration.")
    print("The bridge database is stored in ~/Library/Application Support/BrowserMemory/hermes-bridge.sqlite3.")
    return 0


if __name__ == "__main__":
    raise SystemExit(main())
