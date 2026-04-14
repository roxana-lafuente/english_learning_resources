import os
from pathlib import Path

from dotenv import load_dotenv

load_dotenv(Path(__file__).resolve().parents[2] / ".env")

SECRET_KEY: str = os.environ.get("SECRET_KEY", "changeme")
ALGORITHM: str = "HS256"
ACCESS_TOKEN_EXPIRE_MINUTES: int = 60 * 24 * 7  # 7 days

PAYPAL_CLIENT_ID: str = os.environ.get("PAYPAL_CLIENT_ID", "")
PAYPAL_CLIENT_SECRET: str = os.environ.get("PAYPAL_CLIENT_SECRET", "")
PAYPAL_SANDBOX: bool = os.environ.get("PAYPAL_SANDBOX", "true").lower() != "false"
PAYPAL_PLAN_ID_MONTHLY: str = os.environ.get("PAYPAL_PLAN_ID_MONTHLY", "")
PAYPAL_PLAN_ID_YEARLY: str = os.environ.get("PAYPAL_PLAN_ID_YEARLY", "")
