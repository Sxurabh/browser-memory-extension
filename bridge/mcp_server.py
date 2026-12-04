#!/usr/bin/env python3
"""Read-only stdio MCP server for the Browser Memory Native Messaging mirror."""

from __future__ import annotations

import json
import os
import sqlite3
import sys
from pathlib import Path
from typing import Any


STORES = ["events", "pages", "visits", "downloads", "bookmarks"]


def database_path() -> Path:
    override = os.environ.get("BROWSER_MEMORY_BRIDGE_DB")
    if override:
        return Path(override).expanduser()
    return Path.home() / "Library" / "Application Support" / "BrowserMemory" / "hermes-bridge.sqlite3"


def connect() -> sqlite3.Connection:
    connection = sqlite3.connect(f"file:{database_path()}?mode=ro", uri=True, timeout=5)
    connection.row_factory = sqlite3.Row
    return connection


def tools() -> list[dict[str, Any]]:
    return [
        {
            "name": "browser_memory_get_stats",
            "description": "Get the current counts and most recent sync time for Browser Memory records mirrored from Brave/Chrome.",
            "inputSchema": {"type": "object", "properties": {}, "additionalProperties": False},
        },
        {
            "name": "browser_memory_get_activity",
            "description": "Retrieve raw Browser Memory records on demand. Results are newest first. Page text is omitted by default; use browser_memory_get_record to retrieve one full page snapshot.",
            "inputSchema": {
                "type": "object",
                "properties": {
                    "stores": {"type": "array", "items": {"type": "string", "enum": STORES}, "description": "Optional stores to include; defaults to all."},
                    "since_ms": {"type": "integer", "description": "Optional inclusive Unix-millisecond lower timestamp bound."},
                    "before_ms": {"type": "integer", "description": "Optional exclusive Unix-millisecond upper timestamp bound."},
                    "domain": {"type": "string", "description": "Optional exact domain filter."},
                    "limit": {"type": "integer", "minimum": 1, "maximum": 100, "description": "Maximum rows to return; defaults to 30."},
                },
                "additionalProperties": False,
            },
        },
        {
            "name": "browser_memory_search",
            "description": "Search the mirrored raw activity payloads for a phrase. Page text may match; use get_record to fetch full page text.",
            "inputSchema": {
                "type": "object",
                "properties": {
                    "query": {"type": "string", "minLength": 1},
                    "stores": {"type": "array", "items": {"type": "string", "enum": STORES}},
                    "since_ms": {"type": "integer"},
                    "limit": {"type": "integer", "minimum": 1, "maximum": 100},
                },
                "required": ["query"],
                "additionalProperties": False,
            },
        },
        {
            "name": "browser_memory_get_record",
            "description": "Retrieve one full mirrored record by store and stable record ID. For page records this includes captured readable text.",
            "inputSchema": {
                "type": "object",
                "properties": {
                    "store": {"type": "string", "enum": STORES},
                    "record_id": {"type": "string"},
                },
                "required": ["store", "record_id"],
                "additionalProperties": False,
            },
        },
    ]


def public_record(row: sqlite3.Row, include_page_text: bool = False) -> dict[str, Any]:
    payload = json.loads(row["payload"])
    if row["store"] == "pages" and not include_page_text:
        payload.pop("textContent", None)
        payload.pop("links", None)
    return {"store": row["store"], "record_id": row["record_id"], "record_time": row["record_time"], "record": payload}


def get_stats() -> dict[str, Any]:
    if not database_path().exists():
        return {"database_ready": False, "stores": {store: 0 for store in STORES}, "last_sync_ms": None}
    with connect() as connection:
        counts = {row["store"]: row["count"] for row in connection.execute("SELECT store, COUNT(*) AS count FROM records GROUP BY store")}
        meta_table = connection.execute("SELECT name FROM sqlite_master WHERE type='table' AND name='metadata'").fetchone()
        last_row = connection.execute("SELECT value FROM metadata WHERE key='last_sync_ms'").fetchone() if meta_table else None
        last = int(last_row[0]) if last_row else None
    return {"database_ready": True, "stores": {store: counts.get(store, 0) for store in STORES}, "last_sync_ms": last}


def get_activity(args: dict[str, Any]) -> list[dict[str, Any]]:
    stores = args.get("stores") or STORES
    if not isinstance(stores, list) or any(store not in STORES for store in stores):
        raise ValueError("stores contains an unsupported store")
    limit = max(1, min(100, int(args.get("limit", 30))))
    if not database_path().exists():
        return []
    clauses = [f"store IN ({','.join('?' for _ in stores)})"]
    params: list[Any] = list(stores)
    if args.get("since_ms") is not None:
        clauses.append("record_time >= ?"); params.append(int(args["since_ms"]))
    if args.get("before_ms") is not None:
        clauses.append("record_time < ?"); params.append(int(args["before_ms"]))
    if args.get("domain"):
        clauses.append("domain = ?"); params.append(str(args["domain"]).lower().removeprefix("www."))
    sql = f"SELECT store, record_id, payload, record_time FROM records WHERE {' AND '.join(clauses)} ORDER BY record_time DESC LIMIT ?"
    params.append(limit)
    with connect() as connection:
        rows = connection.execute(sql, params).fetchall()
    return [public_record(row) for row in rows]


def search_records(args: dict[str, Any]) -> list[dict[str, Any]]:
    query = str(args.get("query", "")).strip()
    if not query:
        raise ValueError("query cannot be empty")
    if not database_path().exists():
        return []
    stores = args.get("stores") or STORES
    if not isinstance(stores, list) or any(store not in STORES for store in stores):
        raise ValueError("stores contains an unsupported store")
    limit = max(1, min(100, int(args.get("limit", 20))))
    clauses = [f"store IN ({','.join('?' for _ in stores)})", "payload LIKE ? ESCAPE '\\'"]
    escaped = query.replace("\\", "\\\\").replace("%", "\\%").replace("_", "\\_")
    params: list[Any] = [*stores, f"%{escaped}%"]
    if args.get("since_ms") is not None:
        clauses.append("record_time >= ?"); params.append(int(args["since_ms"]))
    params.append(limit)
    with connect() as connection:
        rows = connection.execute(f"SELECT store, record_id, payload, record_time FROM records WHERE {' AND '.join(clauses)} ORDER BY record_time DESC LIMIT ?", params).fetchall()
    return [public_record(row) for row in rows]


def get_record(args: dict[str, Any]) -> dict[str, Any] | None:
    store, record_id = args.get("store"), args.get("record_id")
    if store not in STORES or not isinstance(record_id, str):
        raise ValueError("store and record_id are required")
    if not database_path().exists():
        return None
    with connect() as connection:
        row = connection.execute("SELECT store, record_id, payload, record_time FROM records WHERE store = ? AND record_id = ?", (store, record_id)).fetchone()
    return public_record(row, include_page_text=True) if row else None


def call_tool(name: str, args: dict[str, Any]) -> Any:
    if name == "browser_memory_get_stats": return get_stats()
    if name == "browser_memory_get_activity": return get_activity(args)
    if name == "browser_memory_search": return search_records(args)
    if name == "browser_memory_get_record": return get_record(args)
    raise ValueError(f"unknown tool: {name}")


def response(request_id: Any, result: Any) -> None:
    sys.stdout.write(json.dumps({"jsonrpc": "2.0", "id": request_id, "result": result}, ensure_ascii=False) + "\n")
    sys.stdout.flush()


def error(request_id: Any, code: int, message: str) -> None:
    sys.stdout.write(json.dumps({"jsonrpc": "2.0", "id": request_id, "error": {"code": code, "message": message}}, ensure_ascii=False) + "\n")
    sys.stdout.flush()


def main() -> None:
    for line in sys.stdin:
        try:
            request = json.loads(line)
            method, request_id = request.get("method"), request.get("id")
            if method == "notifications/initialized" or method == "notifications/cancelled":
                continue
            if method == "initialize":
                params = request.get("params", {})
                response(request_id, {
                    "protocolVersion": params.get("protocolVersion", "2024-11-05"),
                    "capabilities": {"tools": {"listChanged": False}},
                    "serverInfo": {"name": "browser-memory", "version": "1.0.0"},
                    "instructions": "Read-only access to the local Browser Memory mirror. Use get_stats to check sync freshness; page text is omitted from activity/search results until get_record is called."
                })
            elif method == "ping":
                response(request_id, {})
            elif method == "tools/list":
                response(request_id, {"tools": tools()})
            elif method == "tools/call":
                params = request.get("params", {})
                try:
                    value = call_tool(params.get("name", ""), params.get("arguments") or {})
                    response(request_id, {"content": [{"type": "text", "text": json.dumps(value, ensure_ascii=False)}], "isError": False})
                except Exception as tool_error:
                    response(request_id, {"content": [{"type": "text", "text": str(tool_error)}], "isError": True})
            elif request_id is not None:
                error(request_id, -32601, f"Method not found: {method}")
        except Exception as parse_error:
            print(f"Browser Memory MCP parse error: {parse_error}", file=sys.stderr, flush=True)


if __name__ == "__main__":
    main()
