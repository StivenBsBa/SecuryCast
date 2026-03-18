from decouple import config

DATABASES = {
    "default": {
        "ENGINE": "django.db.backends.mysql",
        "NAME": config("MYSQL_DATABASE", default="db"),
        "USER": config("MYSQL_USER", default="user"),
        "PASSWORD": config("MYSQL_PASSWORD", default="password"),
        "HOST": config("MYSQL_HOST", default="localhost"),
        "PORT": "3306",
        "OPTIONS": {
            "charset": "utf8mb4",
        },
    }
}