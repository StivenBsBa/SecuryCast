from django.contrib import admin
from django.urls import path, include
from django.conf import settings
from config.swagger import urlpatterns_docs

urlpatterns = [
    path("admin/", admin.site.urls),
    path("api/users/", include("apps.users.urls")),
    path("api/auth/", include("apps.authentication.urls")),
]

# Swagger solo en desarrollo
if settings.DEBUG:
    urlpatterns += urlpatterns_docs