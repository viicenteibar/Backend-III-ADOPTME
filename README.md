# 🐾 AdoptMe - Backend API

[![Docker Image](https://img.shields.io/badge/Docker-Available-blue?logo=docker)](https://hub.docker.com/r/viicenteibar/adoptme)
[![Node.js](https://img.shields.io/badge/Node.js-18+-green?logo=node.js)](https://nodejs.org/)
[![License](https://img.shields.io/badge/License-ISC-yellow.svg)](LICENSE)
# 🐾 AdoptMe - Backend API

[![Docker Image](https://img.shields.io/badge/Docker-Available-blue?logo=docker)](https://hub.docker.com/r/viicenteibar/adoptme)
[![Node.js](https://img.shields.io/badge/Node.js-18+-green?logo=node.js)](https://nodejs.org/)
[![License](https://img.shields.io/badge/License-ISC-yellow.svg)](LICENSE)

## 📋 Descripción

**AdoptMe** es una plataforma backend REST API para facilitar la adopción de mascotas. Permite a los usuarios registrarse, ver mascotas disponibles, realizar adopciones y gestionar su perfil. La aplicación está construida con **Express.js** y **MongoDB**, e incluye documentación automática con **Swagger/OpenAPI**.

---

## 🎯 Características Principales


---

## 📁 Estructura del Proyecto

```
adoptme-backend/
├── src/
│   ├── app.js                 # Aplicación principal
│   ├── config/
│   │   └── swagger.config.js  # Configuración de Swagger
│   ├── controllers/           # Lógica de controladores
│   ├── routes/                # Definición de rutas
│   ├── services/              # Servicios de negocio
│   ├── dao/                   # Data Access Objects
│   │   └── models/            # Modelos de Mongoose
│   ├── dto/                   # Data Transfer Objects
│   ├── repository/            # Patrones de repositorio
│   ├── utils/                 # Utilidades
│   ├── docs/                  # Documentación YAML
│   └── public/                # Archivos estáticos
├── test/
│   └── adoption.test.js       # Tests de adopciones
├── Dockerfile                 # Configuración Docker
├── .dockerignore              # Archivos a ignorar en Docker
├── .env.example               # Ejemplo de variables de entorno
├── package.json               # Dependencias del proyecto
└── README.md                  # Este archivo
```

---

## 🚀 Instalación y Configuración

### Prerrequisitos

- **Node.js** v18 o superior
- **npm** o **yarn**
- **MongoDB** (local o en la nube)
- **Docker** (opcional, para containerización)

### 1. Clonar el Repositorio

```bash
git clone https://github.com/viicenteibar/adoptme-backend.git
cd adoptme-backend
```

### 2. Instalar Dependencias

```bash
npm install
```

### 3. Configurar Variables de Entorno

Copia el archivo `.env.example` a `.env` y configura tus variables:

```bash
cp .env.example .env
```

**Edita el archivo `.env`:**

```env
# Base de datos
MONGO_URL=mongodb+srv://usuario:password@cluster.mongodb.net/adoptme_db

# Servidor
PORT=8080
NODE_ENV=production

# Seguridad
JWT_SECRET=tu_clave_secreta_jwt
COOKIE_SECRET=tu_clave_secreta_cookies

# Logs
LOG_LEVEL=info
```

### 4. Ejecutar la Aplicación

**Modo desarrollo** (con auto-recarga):
```bash
npm run dev
```

**Modo producción**:
```bash
npm start
```

La aplicación estará disponible en `http://localhost:8080`

---

## 📚 Documentación de API

### Acceder a Swagger UI

Una vez que la aplicación esté corriendo, accede a la documentación interactiva:

```
http://localhost:8080/api/docs
```

Aquí encontrarás:
- Todos los endpoints disponibles
- Esquemas de peticiones y respuestas
- Posibilidad de probar los endpoints directamente

### Endpoints Principales

#### 👥 Usuarios
- `GET /api/users` - Obtener todos los usuarios
- `GET /api/users/{uid}` - Obtener usuario por ID
- `PUT /api/users/{uid}` - Actualizar usuario
- `DELETE /api/users/{uid}` - Eliminar usuario

#### 🐕 Mascotas
- `GET /api/pets` - Obtener todas las mascotas
- `GET /api/pets/{pid}` - Obtener mascota por ID
- `POST /api/pets` - Crear nueva mascota
- `PUT /api/pets/{pid}` - Actualizar mascota
- `DELETE /api/pets/{pid}` - Eliminar mascota

#### 💕 Adopciones
- `GET /api/adoptions` - Obtener todas las adopciones
- `GET /api/adoptions/{aid}` - Obtener adopción por ID
- `POST /api/adoptions/{uid}/{pid}` - Crear nueva adopción

#### 🔐 Sesiones
- `POST /api/sessions/register` - Registrar usuario
- `POST /api/sessions/login` - Iniciar sesión
- `POST /api/sessions/logout` - Cerrar sesión

---

## 🧪 Testing

### Ejecutar Tests

```bash
npm test
```

Esto ejecutará los tests funcionales definidos en `test/adoption.test.js` con **Mocha** y **Chai**.

### Cobertura de Tests

Los tests cubren:
- ✅ Obtención de todas las adopciones
- ✅ Obtención de adopción por ID
- ✅ Creación de adopciones exitosas
- ✅ Validación de usuario existente
- ✅ Validación de mascota existente
- ✅ Validación de mascota ya adoptada
- ✅ Manejo de errores HTTP (404, 400, etc.)

---

## 🐳 Docker

### Construir Imagen Docker Localmente

```bash
docker build -t adoptme-api:latest .
```

### Ejecutar Contenedor Localmente

```bash
docker run -d \
  --name adoptme-container \
  -p 8080:8080 \
  -e MONGO_URL=mongodb+srv://usuario:password@cluster.mongodb.net/adoptme_db \
  adoptme-api:latest
```

### Usar Imagen desde DockerHub

La imagen oficial está disponible en **DockerHub**:

```bash
docker pull viicenteibar/adoptme:1.0

docker run -d \
  --name adoptme-app \
  -p 8080:8080 \
  -e MONGO_URL=mongodb+srv://usuario:password@cluster.mongodb.net/adoptme_db \
  viicenteibar/adoptme:1.0
```

**Enlace directo:** [viicenteibar/adoptme en DockerHub](https://hub.docker.com/r/viicenteibar/adoptme)

### Docker Compose (Opcional)

Crea un archivo `docker-compose.yml`:

```yaml
version: '3.8'

services:
  adoptme-api:
    image: viicenteibar/adoptme:1.0
    ports:
      - "8080:8080"
    environment:
      - MONGO_URL=mongodb+srv://usuario:password@cluster.mongodb.net/adoptme_db
      - NODE_ENV=production
    restart: unless-stopped
```

Ejecuta con:
```bash
docker-compose up -d
```

---

## 📦 Publicación en DockerHub

### 1. Crear Cuenta en DockerHub

Ve a [https://hub.docker.com](https://hub.docker.com) y crea una cuenta gratuita.

### 2. Login en Docker

```bash
docker login
```

Ingresa tu usuario y contraseña de DockerHub.

### 3. Taggear Imagen

```bash
docker tag adoptme:local viicenteibar/adoptme:1.0
```

### 4. Subir Imagen a DockerHub

```bash
docker push viicenteibar/adoptme:1.0
```

### 5. Verificar en DockerHub

La imagen está disponible en:
```
https://hub.docker.com/r/viicenteibar/adoptme
```

---

## 📝 Dependencias Principales

### Producción
- **express** ^4.18.2 - Framework web
- **mongoose** ^6.7.5 - ODM para MongoDB
- **jsonwebtoken** ^8.5.1 - Autenticación JWT
- **bcrypt** ^5.1.0 - Hash de contraseñas
- **multer** ^1.4.5 - Carga de archivos
- **cookie-parser** ^1.4.6 - Parseo de cookies
- **swagger-ui-express** ^5.0.1 - UI interactivo de Swagger
- **swagger-jsdoc** ^6.2.8 - Generación de OpenAPI

### Desarrollo
- **mocha** ^10.8.2 - Test runner
- **chai** ^4.5.0 - Assertion library
- **supertest** ^7.1.4 - Testing HTTP
- **nodemon** - Auto-recarga en desarrollo
- **dotenv** ^17.2.3 - Variables de entorno

---

## 🔧 Variables de Entorno

Consulta `.env.example` para ver todas las variables disponibles:

| Variable | Descripción | Ejemplo |
|----------|-------------|---------|
| `MONGO_URL` | URL de conexión a MongoDB | `mongodb+srv://...` |
| `PORT` | Puerto del servidor | `8080` |
| `NODE_ENV` | Ambiente de ejecución | `production` |
| `JWT_SECRET` | Clave secreta JWT | `miClave123` |
| `JWT_EXPIRATION` | Expiración del token | `24h` |
| `COOKIE_SECRET` | Clave secreta de cookies | `miClave456` |
| `UPLOAD_DIR` | Directorio de subidas | `./public/img` |
| `LOG_LEVEL` | Nivel de logs | `info` |

---

## 🤝 Contribución

Las contribuciones son bienvenidas. Para cambios importantes:

1. Haz un fork del repositorio
2. Crea una rama para tu feature (`git checkout -b feature/AmazingFeature`)
3. Commit tus cambios (`git commit -m 'Add some AmazingFeature'`)
4. Push a la rama (`git push origin feature/AmazingFeature`)
5. Abre un Pull Request

---

## 📄 Licencia

Este proyecto está bajo la licencia **ISC**. Ver el archivo `LICENSE` para más detalles.

---

## 👨‍💻 Autor

**CoderHouse Students** - Backend Development Course

---

## 📞 Soporte

Para reportar problemas, crear sugerencias o preguntas:

- 📧 Email: contacto@adoptme.com
- 💬 Issues: [GitHub Issues](https://github.com/viicenteibar/adoptme-backend/issues)
- 🐳 Docker Hub: [viicenteibar/adoptme](https://hub.docker.com/r/viicenteibar/adoptme)

---

## 🎉 ¡Gracias por usar AdoptMe!

Ayudamos a conectar mascotas con sus nuevos hogares. 🏡🐾

**Última actualización**: 10 de Noviembre de 2025

---

## ✅ Checklist de Entregas

- [x] Documentación Swagger completada para Users
- [x] Tests funcionales para todos los endpoints de Adoptions
- [x] Dockerfile creado y optimizado
- [x] Imagen publicada en DockerHub
- [x] README.md con instrucciones completas
- [x] Variables de entorno documentadas
- [x] .dockerignore configurado

---

*Desarrollado con ❤️ para CoderHouse*
