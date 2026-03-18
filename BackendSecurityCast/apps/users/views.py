from django_filters.rest_framework import DjangoFilterBackend
from rest_framework import status, viewsets
from rest_framework.permissions import AllowAny, IsAuthenticated
from rest_framework.response import Response
from drf_spectacular.utils import extend_schema, OpenApiParameter

from .models import User
from .serializers import UserCreateSerializer, UserSerializer, UserUpdateSerializer


class UserViewSet(viewsets.ModelViewSet):
    
    queryset = User.objects.filter(is_active=True)
    permission_classes = [IsAuthenticated]
    filter_backends = [DjangoFilterBackend]
    filterset_fields = ["email", "is_active"]

    def get_permissions(self):
        if self.action == "create":
            return [AllowAny()]
        return super().get_permissions()

    def get_serializer_class(self):
        if self.action == "create":
            return UserCreateSerializer
        elif self.action in ["update", "partial_update"]:
            return UserUpdateSerializer
        return UserSerializer

    # 🔹 LIST
    @extend_schema(
        summary="Listar usuarios",
        description="Lista paginada de usuarios. Permite filtrar por email y estado activo.",
        parameters=[
            OpenApiParameter(name="email", description="Filtrar por email", required=False, type=str),
            OpenApiParameter(name="is_active", description="Filtrar por estado", required=False, type=bool),
        ],
        tags=["Users"],
    )
    def list(self, request, *args, **kwargs):
        return super().list(request, *args, **kwargs)

    # 🔹 CREATE
    @extend_schema(
        summary="Crear usuario",
        description="Registro público. La contraseña se encripta automáticamente.",
        request=UserCreateSerializer,
        responses={201: UserSerializer},
        tags=["Users"],
    )
    def create(self, request, *args, **kwargs):
        return super().create(request, *args, **kwargs)

    # 🔹 READ
    @extend_schema(
        summary="Obtener usuario",
        description="Obtiene un usuario por ID",
        tags=["Users"],
    )
    def retrieve(self, request, *args, **kwargs):
        return super().retrieve(request, *args, **kwargs)

    # 🔹 UPDATE
    @extend_schema(
        summary="Actualizar usuario",
        request=UserUpdateSerializer,
        responses={200: UserSerializer},
        tags=["Users"],
    )
    def update(self, request, *args, **kwargs):
        return super().update(request, *args, **kwargs)

    # 🔹 PARTIAL UPDATE
    @extend_schema(
        summary="Actualizar parcialmente usuario",
        request=UserUpdateSerializer,
        responses={200: UserSerializer},
        tags=["Users"],
    )
    def partial_update(self, request, *args, **kwargs):
        return super().partial_update(request, *args, **kwargs)

    # 🔹 DELETE (SOFT)
    @extend_schema(
        summary="Eliminar usuario (soft delete)",
        description="Marca el usuario como inactivo",
        responses={204: None},
        tags=["Users"],
    )
    def destroy(self, request, *args, **kwargs):
        instance = self.get_object()
        instance.is_active = False
        instance.save()
        return Response(status=status.HTTP_204_NO_CONTENT)