import os

class Config:
    UPLOAD_DIR = os.path.join(os.path.dirname(os.path.dirname(__file__)), "uploads")
    os.makedirs(UPLOAD_DIR, exist_ok=True)
    GEMINI_API_KEY = os.environ.get("GEMINI_API_KEY") or "YOUR_API_KEY_HERE"
    NEWS_API_KEY = os.environ.get("NEWS_API_KEY", "")
    GOOGLE_FACT_CHECK_API_KEY = os.environ.get("GOOGLE_FACT_CHECK_API_KEY", "") 