# TestCat API

API REST construida con Django que ofrece autenticación JWT, gestión de usuarios y documentación Swagger/OpenAPI.

## 🚀 Tecnologías Principales

- **Lenguaje:** Python 3.11+
- **Framework Web:** Django 4.2.16
- **API Toolkit:** Django REST Framework (DRF) 3.15.2
- **Autenticación:** JWT (SimpleJWT)
- **Base de Datos:** MySQL 8.0
- **Documentación:** drf-spectacular (OpenAPI 3.0)
- **Contenerización:** Docker & Docker Compose

## 🛠️ Configuración y Ejecución

El proyecto está completamente Dockerizado para facilitar su despliegue y desarrollo local.

### Requisitos Previos

- Docker y Docker Compose instalados.
- Archivo `.env` configurado (puedes basarte en las variables requeridas en `docker-compose.yml`).

### Pasos para Ejecutar

1. **Construir e iniciar los contenedores:**

   ```bash
   docker compose up --build
   ```

2. **Migraciones y Datos iniciales:**
   El contenedor `web` ejecuta automáticamente las migraciones y un comando de "seeding" al iniciar. Sin embargo, puedes ejecutarlos manualmente si es necesario:

   ```bash
   # Ejecutar migraciones
   docker compose exec web python manage.py migrate

   # Cargar usuarios de prueba
   docker compose exec web python manage.py seed_users
   ```

3. **Acceso a la API:**
   La aplicación estará disponible en `http://localhost:8000`.

## 📖 Documentación de la API

El proyecto utiliza `drf-spectacular` para generar documentación interactiva.

- **Swagger UI:** [http://localhost:8000/api/docs/](http://localhost:8000/api/docs/)
- **Redoc:** [http://localhost:8000/api/redoc/](http://localhost:8000/api/redoc/)
- **Esquema OpenAPI (JSON):** [http://localhost:8000/api/schema/](http://localhost:8000/api/schema/)

## 🔐 Autenticación y Usuarios

### Usuarios de Prueba (Seed)

| Email             | Contraseña | Rol             |
| ----------------- | ---------- | --------------- |
| admin@testcat.com | Admin1234! | Superusuario    |
| john@testcat.com  | John1234!  | Usuario Regular |
| jane@testcat.com  | Jane1234!  | Usuario Regular |

### Endpoints Principales

#### Autenticación (`/api/auth/`)

- `POST /login/`: Obtener tokens JWT (Access & Refresh).
- `POST /password-reset/`: Solicitar restablecimiento de contraseña.
- `POST /password-reset/confirm/`: Confirmar cambio de contraseña.

#### Usuarios (`/api/users/`)

- `GET /`: Listar todos los usuarios (requiere autenticación).
- `POST /`: Crear un nuevo usuario.
- `GET /{id}/`: Detalle de un usuario específico.
- `PUT/PATCH /{id}/`: Actualizar información del usuario.
- `DELETE /{id}/`: Desactivación lógica (Soft Delete) del usuario.

## 🏗️ Estructura del Proyecto

```text
testCat/
├── apps/               # Aplicaciones de Django
│   ├── authentication/ # Lógica de login y tokens
│   └── users/          # Gestión de modelos y perfiles de usuario
├── config/             # Configuración del proyecto
│   ├── settings/       # Ajustes divididos (base, db, drf, etc.)
│   ├── urls.py         # Enrutamiento principal
│   └── swagger.py      # Configuración de documentación
├── manage.py           # Utilidad de administración de Django
├── Dockerfile          # Definición de la imagen Docker
└── docker-compose.yml  # Orquestación de servicios (App + DB)
```

## ⚙️ Variables de Entorno

Asegúrate de configurar los siguientes valores en tu `.env`:

- `SECRET_KEY`: Llave secreta de Django.
- `MYSQL_DATABASE`, `MYSQL_USER`, `MYSQL_PASSWORD`, `MYSQL_ROOT_PASSWORD`: Configuración de la base de datos.
- `DB_HOST`, `DB_PORT`: Conectividad (usar `db` y `3306` para Docker).
