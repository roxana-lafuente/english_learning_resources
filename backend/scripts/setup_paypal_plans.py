"""
Run this script once to create the PayPal product and billing plans.
It will print the plan IDs to add to your .env files.

Usage:
    cd backend
    source .venv/bin/activate
    python scripts/setup_paypal_plans.py
"""

import asyncio
import os
from pathlib import Path

import httpx
from dotenv import load_dotenv

load_dotenv(Path(__file__).resolve().parents[2] / ".env")

PAYPAL_CLIENT_ID = os.environ["PAYPAL_CLIENT_ID"]
PAYPAL_CLIENT_SECRET = os.environ["PAYPAL_CLIENT_SECRET"]
PAYPAL_SANDBOX = os.environ.get("PAYPAL_SANDBOX", "true").lower() != "false"
BASE = (
    "https://api-m.sandbox.paypal.com" if PAYPAL_SANDBOX else "https://api-m.paypal.com"
)


async def get_token(client: httpx.AsyncClient) -> str:
    res = await client.post(
        f"{BASE}/v1/oauth2/token",
        data={"grant_type": "client_credentials"},
        auth=(PAYPAL_CLIENT_ID, PAYPAL_CLIENT_SECRET),
    )
    res.raise_for_status()
    return res.json()["access_token"]


async def main() -> None:
    async with httpx.AsyncClient() as client:
        token = await get_token(client)
        headers = {
            "Authorization": f"Bearer {token}",
            "Content-Type": "application/json",
        }

        # 1. Create product
        print("Creating product...")
        res = await client.post(
            f"{BASE}/v1/catalogs/products",
            json={
                "name": "Lingua-e Pro",
                "description": "English learning for software developers",
                "type": "SERVICE",
                "category": "EDUCATIONAL_AND_TEXTBOOKS",
            },
            headers=headers,
        )
        res.raise_for_status()
        product_id = res.json()["id"]
        print(f"  Product ID: {product_id}")

        # 2. Create monthly plan
        print("Creating monthly plan...")
        res = await client.post(
            f"{BASE}/v1/billing/plans",
            json={
                "product_id": product_id,
                "name": "Lingua-e Pro Monthly",
                "billing_cycles": [
                    {
                        "frequency": {"interval_unit": "MONTH", "interval_count": 1},
                        "tenure_type": "REGULAR",
                        "sequence": 1,
                        "total_cycles": 0,
                        "pricing_scheme": {
                            "fixed_price": {"value": "25", "currency_code": "USD"}
                        },
                    }
                ],
                "payment_preferences": {
                    "auto_bill_outstanding": True,
                    "payment_failure_threshold": 3,
                },
            },
            headers=headers,
        )
        res.raise_for_status()
        monthly_plan_id = res.json()["id"]
        print(f"  Monthly Plan ID: {monthly_plan_id}")

        # 3. Create test plan ($1/month)
        print("Creating test plan...")
        res = await client.post(
            f"{BASE}/v1/billing/plans",
            json={
                "product_id": product_id,
                "name": "Lingua-e Pro Test",
                "billing_cycles": [
                    {
                        "frequency": {"interval_unit": "MONTH", "interval_count": 1},
                        "tenure_type": "REGULAR",
                        "sequence": 1,
                        "total_cycles": 0,
                        "pricing_scheme": {
                            "fixed_price": {"value": "1", "currency_code": "USD"}
                        },
                    }
                ],
                "payment_preferences": {
                    "auto_bill_outstanding": True,
                    "payment_failure_threshold": 3,
                },
            },
            headers=headers,
        )
        res.raise_for_status()
        test_plan_id = res.json()["id"]
        print(f"  Test Plan ID: {test_plan_id}")

        # 4. Create yearly plan
        print("Creating yearly plan...")
        res = await client.post(
            f"{BASE}/v1/billing/plans",
            json={
                "product_id": product_id,
                "name": "Lingua-e Pro Yearly",
                "billing_cycles": [
                    {
                        "frequency": {"interval_unit": "YEAR", "interval_count": 1},
                        "tenure_type": "REGULAR",
                        "sequence": 1,
                        "total_cycles": 0,
                        "pricing_scheme": {
                            "fixed_price": {"value": "120", "currency_code": "USD"}
                        },
                    }
                ],
                "payment_preferences": {
                    "auto_bill_outstanding": True,
                    "payment_failure_threshold": 3,
                },
            },
            headers=headers,
        )
        res.raise_for_status()
        yearly_plan_id = res.json()["id"]
        print(f"  Yearly Plan ID: {yearly_plan_id}")

    print("\nAdd these to your .env and frontend/.env.local:\n")
    print(f"PAYPAL_PLAN_ID_MONTHLY={monthly_plan_id}")
    print(f"PAYPAL_PLAN_ID_YEARLY={yearly_plan_id}")
    print(f"PAYPAL_PLAN_ID_TEST={test_plan_id}")
    print(f"NEXT_PUBLIC_PAYPAL_PLAN_ID_MONTHLY={monthly_plan_id}")
    print(f"NEXT_PUBLIC_PAYPAL_PLAN_ID_YEARLY={yearly_plan_id}")
    print(f"NEXT_PUBLIC_PAYPAL_PLAN_ID_TEST={test_plan_id}")


if __name__ == "__main__":
    asyncio.run(main())
