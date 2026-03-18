from django.conf import settings
from django.core.mail import send_mail
from django.core import signing
from rest_framework.views import APIView
from rest_framework.permissions import AllowAny
from rest_framework.response import Response
from rest_framework import status
from drf_spectacular.utils import extend_schema
from apps.users.models import User
from ..serializers import (
    PasswordResetRequestSerializer,
    PasswordResetConfirmSerializer,
    MessageResponseSerializer,
)

# REQUEST RESET
class PasswordResetRequestView(APIView):

    permission_classes = [AllowAny]

    @extend_schema(
        summary="Solicitar reset password",
        request=PasswordResetRequestSerializer,
        responses={200: MessageResponseSerializer},
        tags=["Authentication"],
    )
    def post(self, request):
        serializer = PasswordResetRequestSerializer(data=request.data)
        serializer.is_valid(raise_exception=True)

        email = serializer.validated_data["email"]

        try:
            user = User.objects.get(email=email, is_active=True)
            
            # Generate stateless token that wraps the user email
            reset_token = signing.dumps({"email": user.email})

            frontend_url = getattr(settings, "FRONTEND_RESET_URL", "http://localhost:5173/reset-password")
            reset_link = f"{frontend_url}?token={reset_token}"

            send_mail(
                subject="Password Reset",
                message=f"Reset your password: {reset_link}",
                from_email=None,
                recipient_list=[user.email],
            )
        except User.DoesNotExist:
            # We return exactly the same response if user does not exist 
            # to prevent User Enumeration vulnerabilities
            pass

        return Response(
            {"message": "If your email exists in our system, you will receive a password reset link shortly."},
            status=status.HTTP_200_OK,
        )

# CONFIRM RESET
class PasswordResetConfirmView(APIView):
    """
    Reset password using signed token
    """

    permission_classes = [AllowAny]

    @extend_schema(
        summary="Confirmar reset password",
        request=PasswordResetConfirmSerializer,
        responses={200: MessageResponseSerializer},
        tags=["Authentication"],
    )
    def post(self, request):
        serializer = PasswordResetConfirmSerializer(data=request.data)
        serializer.is_valid(raise_exception=True)

        new_password = serializer.validated_data["new_password"]
        user = serializer.validated_data["reset_user"]

        user.set_password(new_password)
        user.save()

        return Response(
            {"message": "Password reset successful"},
            status=status.HTTP_200_OK,
        )