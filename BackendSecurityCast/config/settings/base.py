from pathlib import Path
from decouple import config

BASE_DIR = Path(__file__).resolve().parent.parent.parent

# CORE
SECRET_KEY = config("SECRET_KEY", default="unsafe-dev-key")
DEBUG = True
ALLOWED_HOSTS = ["*"]
CORS_ALLOW_ALL_ORIGINS = True
CORS_ALLOW_CREDENTIALS = True

# IMPORTS MODULARES
from .apps import INSTALLED_APPS
from .middleware import MIDDLEWARE
from .database import DATABASES
from .drf import REST_FRAMEWORK
from .jwt import SIMPLE_JWT

# ROOT
ROOT_URLCONF = "config.urls"

# AUTH
AUTH_USER_MODEL = "users.User"

# TEMPLATES
TEMPLATES = [
    {
        "BACKEND": "django.template.backends.django.DjangoTemplates",
        "APP_DIRS": True,
        "OPTIONS": {
            "context_processors": [
                "django.template.context_processors.request",
                "django.contrib.auth.context_processors.auth",
                "django.contrib.messages.context_processors.messages",
            ],
        },
    },
]

# SWAGGER
SPECTACULAR_SETTINGS = {
    "TITLE": "TestCat API",
    "DESCRIPTION": "API de desarrollo",
    "VERSION": "1.0.0",
    "SERVE_INCLUDE_SCHEMA": False,
}

# EMAIL
EMAIL_BACKEND = "django.core.mail.backends.smtp.EmailBackend"
EMAIL_HOST = config("EMAIL_HOST", default="smtp.gmail.com")
EMAIL_PORT = config("EMAIL_PORT", default=587, cast=int)
EMAIL_USE_TLS = config("EMAIL_USE_TLS", default=True, cast=bool)
EMAIL_HOST_USER = config("EMAIL_HOST_USER", default="")
EMAIL_HOST_PASSWORD = config("EMAIL_HOST_PASSWORD", default="")
DEFAULT_FROM_EMAIL = config("DEFAULT_FROM_EMAIL", default=EMAIL_HOST_USER)

# PASSWORD RESET
FRONTEND_RESET_URL = "http://localhost:5173/reset-password"

# TIME
LANGUAGE_CODE = "en-us"
TIME_ZONE = "America/Bogota"
USE_I18N = True
USE_TZ = True

# STATIC
STATIC_URL = "static/"
DEFAULT_AUTO_FIELD = "django.db.models.BigAutoField"