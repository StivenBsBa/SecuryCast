from django.urls import path
from apps.authentication.view.login import LoginView
from apps.authentication.view.password_reset import PasswordResetRequestView, PasswordResetConfirmView

urlpatterns = [
    path("login/", LoginView.as_view(), name="login"),
    path("password-reset/", PasswordResetRequestView.as_view(), name="password-reset"),
    path("password-reset/confirm/", PasswordResetConfirmView.as_view(), name="password-reset-confirm"),
]