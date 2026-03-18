from django.core.management.base import BaseCommand
from apps.users.models import User


class Command(BaseCommand):
    help = "Seed users for testing"

    def handle(self, *args, **kwargs):
        users = [
            {
                "email": "admin@test.com",
                "full_name": "Admin User",
                "password": "Admin123!",
                "is_staff": True,
                "is_superuser": True,
            },
            {
                "email": "user1@test.com",
                "full_name": "Test User 1",
                "password": "User12345",
            },
            {
                "email": "user2@test.com",
                "full_name": "Test User 2",
                "password": "User12345",
            },
        ]

        for data in users:
            email = data["email"]

            if User.objects.filter(email=email).exists():
                self.stdout.write(self.style.WARNING(f"User already exists: {email}"))
                continue

            user = User.objects.create_user(
                email=email,
                full_name=data["full_name"],
                password=data["password"],
                is_staff=data.get("is_staff", False),
                is_superuser=data.get("is_superuser", False),
            )

            self.stdout.write(self.style.SUCCESS(f"Created user: {email}"))

        self.stdout.write(self.style.SUCCESS("Seeding completed successfully!"))