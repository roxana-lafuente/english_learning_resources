"""Test script: create a Systeme.io contact using the exact same code path as the backend.

Prints the full HTTP request payload and response so we can verify that
utm_source is included correctly.

Usage (from backend/):
    python scripts/test_systemeio_contact.py
"""

import json
import logging
import os
import sys
from typing import Any

sys.path.append(os.path.join(os.getcwd()))

import httpx

# Patch httpx.post/patch/get/delete to intercept and log the raw request before
# delegating to the real implementation.
_real_post = httpx.post
_real_patch = httpx.patch
_real_get = httpx.get
_real_delete = httpx.delete


def _log_request(method: str, url: str, **kwargs: Any) -> None:
    print(f"\n{'=' * 60}")
    print(f">>> {method} {url}")
    if "headers" in kwargs:
        safe_headers = {
            k: ("***" if k.lower() == "x-api-key" else v)
            for k, v in kwargs["headers"].items()
        }
        print(f"    Headers: {json.dumps(safe_headers, indent=2)}")
    if "json" in kwargs:
        print(f"    Body:    {json.dumps(kwargs['json'], indent=2)}")
    if "params" in kwargs:
        print(f"    Params:  {kwargs['params']}")


def _log_response(resp: httpx.Response) -> None:
    print(f"<<< {resp.status_code}")
    try:
        print(f"    Body:    {json.dumps(resp.json(), indent=2)}")
    except Exception:
        print(f"    Body:    {resp.text[:500]}")
    print("=" * 60)


def _patched_post(url: str, **kwargs: Any) -> httpx.Response:
    _log_request("POST", url, **kwargs)
    resp = _real_post(url, **kwargs)
    _log_response(resp)
    return resp


def _patched_patch(url: str, **kwargs: Any) -> httpx.Response:
    _log_request("PATCH", url, **kwargs)
    resp = _real_patch(url, **kwargs)
    _log_response(resp)
    return resp


def _patched_get(url: str, **kwargs: Any) -> httpx.Response:
    _log_request("GET", url, **kwargs)
    resp = _real_get(url, **kwargs)
    _log_response(resp)
    return resp


def _patched_delete(url: str, **kwargs: Any) -> httpx.Response:
    _log_request("DELETE", url, **kwargs)
    resp = _real_delete(url, **kwargs)
    _log_response(resp)
    return resp


httpx.post = _patched_post  # type: ignore[assignment]
httpx.patch = _patched_patch  # type: ignore[assignment]
httpx.get = _patched_get  # type: ignore[assignment]
httpx.delete = _patched_delete  # type: ignore[assignment]

# Import AFTER patching httpx so the service module uses the patched versions.
from app.services import systemeio  # noqa: E402

logging.basicConfig(level=logging.DEBUG)

TEST_EMAIL = "roxannitha+testlinguae@gmail.com"
TEST_NAME = "Roxy Test"
TEST_UTM_SOURCE = "organic"

print(f"\nCreating contact: {TEST_EMAIL}")
print(f"  name={TEST_NAME!r}  utm_source={TEST_UTM_SOURCE!r}")

systemeio.add_contact(TEST_EMAIL, TEST_NAME, TEST_UTM_SOURCE)

print("\nDone.")
