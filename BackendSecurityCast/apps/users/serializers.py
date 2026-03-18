from rest_framework import serializers
from .models import User

class UserSerializer(serializers.ModelSerializer):
    class Meta:
        model = User
        fields = ["id", "full_name", "email", "is_active", "created_at"]
        read_only_fields = ["id", "created_at"]
        extra_kwargs = {
            "id": {"help_text": "Unique user UUID"},
            "full_name": {"help_text": "Full name of the user"},
            "email": {"help_text": "Unique email address"},
            "is_active": {"help_text": "Whether the user is active"},
            "created_at": {"help_text": "Account creation timestamp"},
        }

class UserCreateSerializer(serializers.ModelSerializer):
    password = serializers.CharField(write_only=True, min_length=8)

    class Meta:
        model = User
        fields = ["id", "full_name", "email", "password"]
        read_only_fields = ["id"]
        extra_kwargs = {
            "id": {"help_text": "Unique user UUID"},
            "full_name": {"help_text": "Full name of the user"},
            "email": {"help_text": "Unique email address"},
        }

    def validate_email(self, value):
        if User.objects.filter(email=value).exists():
            raise serializers.ValidationError("Email already exists")
        return value

    def create(self, validated_data):
        return User.objects.create_user(**validated_data)

class UserUpdateSerializer(serializers.ModelSerializer):
    password = serializers.CharField(write_only=True, required=False, min_length=8)

    class Meta:
        model = User
        fields = ["full_name", "email", "password", "is_active"]
        extra_kwargs = {
            "full_name": {"help_text": "Full name of the user"},
            "email": {"help_text": "Unique email address"},
            "is_active": {"help_text": "Whether the user is active"},
        }

    def validate_email(self, value):
        user = self.instance
        if User.objects.filter(email=value).exclude(id=user.id).exists():
            raise serializers.ValidationError("Email already exists")
        return value

    def update(self, instance, validated_data):
        password = validated_data.pop("password", None)

        for attr, value in validated_data.items():
            setattr(instance, attr, value)

        if password:
            instance.set_password(password)

        instance.save()
        return instance