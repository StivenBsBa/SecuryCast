# SecuryCast

SecuryCast es una plataforma integral de gestión de seguridad y control de acceso, diseñada con una arquitectura moderna de microservicios (Backend API + Frontend SPA) y completamente orquestada con Docker.

## 🚀 Tecnologías

### Backend
- **Framework:** Django 4.2 & Django REST Framework (DRF)
- **Autenticación:** JWT (JSON Web Tokens)
- **Base de Datos:** MySQL 8.0
- **Documentación:** Swagger UI & ReDoc (via drf-spectacular)

### Frontend
- **Framework:** React 19 (Vite)
- **Enrutamiento:** React Router 7
- **Estado/UI:** Componentes funcionales con Hooks

### Infraestructura
- **Orquestación:** Docker & Docker Compose

## 🛠️ Configuración y Ejecución

El proyecto está diseñado para ejecutarse fácilmente en cualquier entorno utilizando Docker.

### Requisitos Previos
- Docker y Docker Compose instalados.

### Pasos para Iniciar

1.  **Clonar el repositorio**.
2.  **Configurar variables de entorno**: 
    Copia el contenido de `BackendSecurityCast/example.env` a un nuevo archivo `.env` en esa misma carpeta. Este archivo ya contiene datos de ejemplo funcionales para desarrollo.
    ```bash
    cp BackendSecurityCast/example.env BackendSecurityCast/.env
    ```
3.  **Lanzar el entorno**:
    Desde la raíz del proyecto, ejecuta:
    ```bash
    docker compose up --build
    ```

### 🔐 Usuarios de Prueba (Seed)

El backend crea automáticamente estos usuarios al iniciar por primera vez:

| Email | Contraseña | Rol |
| :--- | :--- | :--- |
| `admin@test.com` | `Admin123!` | Superusuario |
| `user1@test.com` | `User12345` | Usuario |
| `user2@test.com` | `User12345` | Usuario |

### Puertos de Acceso
- **Frontend**: [http://localhost:5174](http://localhost:5174)
- **Backend API**: [http://localhost:8000](http://localhost:8000)
- **Documentación API (Swagger)**: [http://localhost:8000/api/docs/](http://localhost:8000/api/docs/)

## 📂 Estructura del Proyecto

```text
SecuryCast/
├── BackendSecurityCast/   # API REST (Django)
│   ├── apps/              # Aplicaciones (auth, users, etc.)
│   ├── config/            # Ajustes y configuración de Django
│   └── Dockerfile         # Configuración Docker del Backend
├── frontSecurityCast/     # Aplicación Web (React)
│   ├── src/               # Código fuente (features, components, etc.)
│   └── Dockerfile         # Configuración Docker del Frontend
├── docker-compose.yml     # Orquestador maestro (DB + Back + Front)
└── .dockerignore          # Archivos excluidos de los contenedores
```

## 🔐 Características Principales

- **Gestión de Usuarios**: Registro, perfiles y administración.
- **Seguridad**: Autenticación robusta basada en tokens JWT.
- **Recuperación de Cuenta**: Flujos de restablecimiento de contraseña.
- **Siembra de Datos**: Usuarios de prueba generados automáticamente al iniciar el backend (vía `seed_users`).

---
Desarrollado como una solución escalable y segura para el control de accesos.
