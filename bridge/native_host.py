#!/usr/bin/env python3
"""Chrome/Brave Native Messaging host that mirrors extension records to SQLite."""

from __future__ import annotations

import json
import os
import sqlite3
import struct
import sys
import time
from pathlib import Path
from typing import Any


def database_path() -> Path:
    override = os.environ.get("BROWSER_MEMORY_BRIDGE_DB")
    if override:
        return Path(override).expanduser()
    return Path.home() / "Library" / "Application Support" / "BrowserMemory" / "hermes-bridge.sqlite3"


def open_database() -> sqlite3.Connection:
    path = database_path()
    path.parent.mkdir(mode=0o700, parents=True, exist_ok=True)
    try:
        path.parent.chmod(0o700)
    except OSError:
        pass
    connection = sqlite3.connect(path, timeout=10)
    try:
        path.chmod(0o600)
    except OSError:
        pass
    connection.execute("PRAGMA journal_mode=WAL")
    connection.execute("PRAGMA synchronous=FULL")
    connection.execute(
        """CREATE TABLE IF NOT EXISTS records (
            store TEXT NOT NULL,
            record_id TEXT NOT NULL,
            payload TEXT NOT NULL,
            record_time INTEGER,
            domain TEXT,
            updated_at INTEGER NOT NULL,
            PRIMARY KEY (store, record_id)
        )"""
    )
    connection.execute("CREATE INDEX IF NOT EXISTS records_time ON records(store, record_time DESC)")
    connection.execute("CREATE INDEX IF NOT EXISTS records_domain_time ON records(domain, record_time DESC)")
    connection.execute("CREATE TABLE IF NOT EXISTS metadata (key TEXT PRIMARY KEY, value TEXT NOT NULL)")
    return connection


def record_time(store: str, value: dict[str, Any]) -> int | None:
    keys = {
        "events": "occurredAt",
        "pages": "lastSeenAt",
        "visits": "startedAt",
        "downloads": "startedAt",
        "bookmarks": "dateAdded",
    }
    timestamp = value.get(keys[store])
    if timestamp is None and store == "bookmarks":
        timestamp = value.get("removedAt")
    try:
        return int(timestamp) if timestamp is not None else None
    except (TypeError, ValueError):
        return None


def apply_changes(message: dict[str, Any]) -> dict[str, Any]:
    changes = message.get("changes")
    if not isinstance(changes, list) or len(changes) > 100:
        raise ValueError("changes must be an array with at most 100 items")
    connection = open_database()
    acknowledged = 0
    try:
        with connection:
            for change in changes:
                store = change.get("store")
                record_id = change.get("recordId")
                operation = change.get("operation")
                if store not in {"events", "pages", "visits", "downloads", "bookmarks"} or not isinstance(record_id, str):
                    raise ValueError("invalid store or recordId")
                if operation == "delete":
                    connection.execute("DELETE FROM records WHERE store = ? AND record_id = ?", (store, record_id))
                elif operation == "upsert":
                    payload = change.get("payload")
                    if not isinstance(payload, dict) or str(payload.get("id")) != record_id:
                        raise ValueError("upsert payload id must match recordId")
                    encoded = json.dumps(payload, ensure_ascii=False, separators=(",", ":"))
                    connection.execute(
                        """INSERT INTO records(store, record_id, payload, record_time, domain, updated_at)
                           VALUES(?, ?, ?, ?, ?, ?)
                           ON CONFLICT(store, record_id) DO UPDATE SET
                             payload=excluded.payload, record_time=excluded.record_time,
                             domain=excluded.domain, updated_at=excluded.updated_at""",
                        (store, record_id, encoded, record_time(store, payload), payload.get("domain"), int(change.get("queuedAt") or 0)),
                    )
                else:
                    raise ValueError("operation must be upsert or delete")
                acknowledged += 1
            connection.execute(
                "INSERT INTO metadata(key, value) VALUES('last_sync_ms', ?) ON CONFLICT(key) DO UPDATE SET value=excluded.value",
                (str(time.time_ns() // 1_000_000),),
            )
    finally:
        connection.close()
    return {"ok": True, "acknowledged": acknowledged}


def get_status() -> dict[str, Any]:
    connection = open_database()
    try:
        count = connection.execute("SELECT COUNT(*) FROM records").fetchone()[0]
        last_row = connection.execute("SELECT value FROM metadata WHERE key='last_sync_ms'").fetchone()
        return {"ok": True, "record_count": count, "last_sync_ms": int(last_row[0]) if last_row else None}
    finally:
        connection.close()


def read_message() -> dict[str, Any] | None:
    header = sys.stdin.buffer.read(4)
    if not header:
        return None
    if len(header) != 4:
        raise ValueError("incomplete native-message header")
    size = struct.unpack("<I", header)[0]
    if size > 8 * 1024 * 1024:
        raise ValueError("native message exceeds 8 MiB")
    data = sys.stdin.buffer.read(size)
    if len(data) != size:
        raise ValueError("incomplete native-message body")
    message = json.loads(data.decode("utf-8"))
    if not isinstance(message, dict):
        raise ValueError("native message must be an object")
    return message


def write_message(message: dict[str, Any]) -> None:
    data = json.dumps(message, ensure_ascii=False, separators=(",", ":")).encode("utf-8")
    sys.stdout.buffer.write(struct.pack("<I", len(data)))
    sys.stdout.buffer.write(data)
    sys.stdout.buffer.flush()


def main() -> int:
    try:
        message = read_message()
        if message is None:
            return 0
        if message.get("operation") == "get_status":
            write_message(get_status())
            return 0
        if message.get("operation") != "apply_changes":
            raise ValueError("unknown operation")
        write_message(apply_changes(message))
        return 0
    except Exception as error:  # Native messaging must report errors over stdout as JSON.
        write_message({"ok": False, "error": str(error)[:500]})
        return 1


if __name__ == "__main__":
    raise SystemExit(main())
