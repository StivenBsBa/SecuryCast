from django.contrib.auth import authenticate
from django.core import signing
from rest_framework import serializers

from apps.users.models import User
from apps.users.serializers import UserSerializer

class LoginSerializer(serializers.Serializer):
    email = serializers.EmailField(help_text="User email address")
    password = serializers.CharField(write_only=True, help_text="User password")

    def validate(self, attrs):
        email = attrs.get("email")
        password = attrs.get("password")

        user = authenticate(email=email, password=password)
        if not user:
            raise serializers.ValidationError("Invalid email or password.")
        if not user.is_active:
            raise serializers.ValidationError("User account is inactive.")

        attrs["user"] = user
        return attrs


class LoginResponseSerializer(serializers.Serializer):
    access = serializers.CharField(help_text="JWT access token")
    refresh = serializers.CharField(help_text="JWT refresh token")
    user = UserSerializer(help_text="Authenticated user data")


class PasswordResetRequestSerializer(serializers.Serializer):
    email = serializers.EmailField(help_text="Email of the account to recover")

    def validate_email(self, value):
        return value


class PasswordResetConfirmSerializer(serializers.Serializer):
    token = serializers.CharField(help_text="Signed token received via email")
    new_password = serializers.CharField(min_length=8, write_only=True, help_text="New password (min 8 characters)")

    def validate(self, attrs):
        token = attrs["token"]
        try:
            # Valid for 24 hours
            payload = signing.loads(token, max_age=86400)
            email = payload.get("email")
            if not email:
                raise serializers.ValidationError({"token": "Invalid token payload."})
            
            user = User.objects.get(email=email, is_active=True)
            attrs["reset_user"] = user
        except signing.SignatureExpired:
            raise serializers.ValidationError({"token": "Token has expired."})
        except signing.BadSignature:
            raise serializers.ValidationError({"token": "Invalid or manipulated token."})
        except User.DoesNotExist:
            raise serializers.ValidationError({"token": "User not found or inactive."})
            
        return attrs


class MessageResponseSerializer(serializers.Serializer):
    message = serializers.CharField(help_text="Response message")


class ErrorResponseSerializer(serializers.Serializer):
    detail = serializers.CharField(help_text="Error detail")


class ValidationErrorResponseSerializer(serializers.Serializer):
    non_field_errors = serializers.ListField(
        child=serializers.CharField(), required=False, help_text="Non-field validation errors"
    )
    field_name = serializers.ListField(
        child=serializers.CharField(), required=False, help_text="Field-specific validation errors"
    )
