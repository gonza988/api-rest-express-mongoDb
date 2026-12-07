# EVENTIFY API
API rest para la gestion de eventos y usuarios, desarollada con Node.js y Express siguendo una arquitectura en capas.
routes → controllers → services → repositories → dao → models

# DESCRIPCION
Para poner en funcionamiento esta aplicacion debemos poner en funcionamiento primero  

# TECNOLOGIAS

Node.js + express4 (esModules) servidor y API rest
MongoDB + Mongoose	Base de datos y modelado
jsonwebtoken (JWT)	Autenticación
passport (passport-local, passport-custom)	Estrategias de autenticación
cookie-parser	Cookies httpOnly
nodemailer	Emails de confirmación de reserva
dotenv	Variables de entorno
cors, helmet, morgan	Seguridad y loggin
nodemon	Recarga en desarrollo

# Variables de entorno

PORT	Puerto del servidor (por defecto 8080)
NODE_ENV	Entorno de ejecución	
MONGO_URL	Cadena de conexión a MongoDB	
JWT_SECRET	Secreto para firmar los JWT
JWT_EXPIRES_IN	Expiración del token (por defecto 1h)	
MAIL_HOST	Host SMTP	
MAIL_PORT	Puerto SMTP (por defecto 587)	
MAIL_USER	Cuenta remitente	
MAIL_PASS	Contraseña o app password	
MAIL_FROM	Remitente que se muestra

# Estructura del proyecto
├── app.js                  # Configuración de Express (middlewares y rutas)
├── server.js               # Punto de entrada: conecta la DB y levanta el servidor
├── config/                 # env, base de datos, passport, mailer
├── routes/                 # Definición de endpoints
├── controllers/            # Manejo de request / response
├── services/               # Lógica de negocio
├── repositories/           # Abstracción del acceso a datos
├── dao/                    # Acceso directo a Mongoose
├── dto/                    # Formato de las respuestas al cliente
├── domain/                 # Reglas de negocio y constantes de eventos
├── models/                 # Esquemas de Mongoose (User, Event, Ticket)
├── middlewares/            # Autenticación y autorización por rol
└── utils/                  # Helpers (hash, jwt, errores, normalización)


# Autenticación
El usuario se registra con POST /api/sessions/register (contraseña hasheada con bcrypt).
Hace login con POST /api/sessions/login: Passport valida las credenciales (email + password), se genera un JWT y se guarda en una cookie httpOnly llamada currentUser.
El middleware auth lee la cookie, verifica el JWT y carga req.user. Si el token falta o es inválido, la request se trata como anónima.
El middleware authorizeRoles(...) responde 401 si no hay usuario autenticado y 403 si el rol no está permitido.
POST /api/sessions/logout elimina la cookie.

# Endpoints
## 📌 Endpoints

### Usuarios

**Ruta base:** `/api/usuarios`

| Método | Endpoint         | Descripción                  |
| ------ | ---------------- | ---------------------------- |
| POST   | `/api/usuarios`      | Crear un nuevo usuario       |
| GET    | `/api/usuarios`      | Obtener todos los usuarios   |
| GET    | `/api/usuarios/:id`  | Obtener un usuario por ID    |
| PUT    | `/api/usuarios/:id`  | Actualizar un usuario por ID |
| DELETE | `/api/usuarios/:id`  | Eliminar un usuario por ID   |

---

#### Crear un usuario

`POST /api/usuarios`

**Body (JSON):**

```json
{
  "nombre": "Juan Pérez",
  "email": "juan@example.com",
  "password": "123456"
}
```

**Respuesta exitosa:** `201 Created`

---

#### Obtener todos los usuarios

`GET /api/usuarios`

**Respuesta exitosa:** `200 OK`

```json
[
  {
    "id": 1,
    "nombre": "Juan Pérez",
    "email": "juan@example.com"
  }
]
```

---

#### Obtener un usuario por ID

`GET /api/usuarios/:id`

**Parámetros de ruta:**

| Parámetro | Tipo   | Descripción          |
| --------- | ------ | -------------------- |
| `id`      | string | ID único del usuario |

**Respuesta exitosa:** `200 OK`

**Error:** `404 Not Found` si el usuario no existe.

---

#### Actualizar un usuario

`PUT /api/usuarios/:id`

**Parámetros de ruta:**

| Parámetro | Tipo   | Descripción          |
| --------- | ------ | -------------------- |
| `id`      | string | ID único del usuario |

**Body (JSON):**

```json
{
  "nombre": "Juan Actualizado",
  "email": "nuevo@example.com"
}
```

**Respuesta exitosa:** `200 OK`

**Error:** `404 Not Found` si el usuario no existe.

---

#### Eliminar un usuario

`DELETE /api/usuarios/:id`

**Parámetros de ruta:**

| Parámetro | Tipo   | Descripción          |
| --------- | ------ | -------------------- |
| `id`      | string | ID único del usuario |

**Respuesta exitosa:** `200 OK`

**Error:** `404 Not Found` si el usuario no existe.
