import os
from pathlib import Path

from dotenv import load_dotenv

load_dotenv(Path(__file__).resolve().parents[2] / ".env")

SECRET_KEY: str = os.environ.get("SECRET_KEY", "changeme")
ALGORITHM: str = "HS256"
ACCESS_TOKEN_EXPIRE_MINUTES: int = 60 * 24 * 30  # 30 days

PAYPAL_CLIENT_ID: str = os.environ.get("PAYPAL_CLIENT_ID", "")
PAYPAL_CLIENT_SECRET: str = os.environ.get("PAYPAL_CLIENT_SECRET", "")
PAYPAL_SANDBOX: bool = os.environ.get("PAYPAL_SANDBOX", "false").lower() != "false"

SYSTEMEIO_TOKEN: str = os.environ.get("SYSTEMEIO_TOKEN", "")

SENTRY_DSN: str = os.environ.get("SENTRY_DSN", "")

RESEND_API_KEY: str = os.environ.get("RESEND_API_KEY", "")
APP_URL: str = os.environ.get("NEXT_PUBLIC_SITE_URL", "http://localhost:3000")

GA4_PROPERTY_ID: str = os.environ.get("GA4_PROPERTY_ID", "")
GOOGLE_APPLICATION_CREDENTIALS: str = os.environ.get(
    "GOOGLE_APPLICATION_CREDENTIALS", ""
)
# Raw JSON contents of the service-account key. Used on hosts (Railway,
# etc.) that hold secrets as env vars rather than files. Takes precedence
# over GOOGLE_APPLICATION_CREDENTIALS if both are set.
GOOGLE_APPLICATION_CREDENTIALS_JSON: str = os.environ.get(
    "GOOGLE_APPLICATION_CREDENTIALS_JSON", ""
)
