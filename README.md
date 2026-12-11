

# DESCRIPCION
Para poner en funcionamiento esta aplicacion debemos poner en funcionamiento primero  

# TECNOLOGIAS

Node.js + express4 (esModules) servidor y API rest
MongoDB + Mongoose	Base de datos y modelado
passport (passport-local, passport-custom)	Estrategias de autenticación
cookie-parser	Cookies httpOnly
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
                  


# Autenticación
El usuario se registra con POST /api/sessions/register (contraseña hasheada con bcrypt).
Hace login con POST /api/sessions/login: Passport valida las credenciales (email ), se genera un JWT y se guarda en una cookie httpOnly llamada currentUser.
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

### Cómo ejecutar el proyecto y probarlo manualmente

+## 1. Requisitos
+
+- Node.js 18 o superior
+- MongoDB corriendo en tu máquina, o una cuenta en MongoDB Atlas
+
+## 2. Instalación
+
+
+git clone https://github.com/gonza988/api-rest-express-mongoDb.git
+cd api-rest-express-mongoDb
+npm install
+```
+
+## 3. Configuración
+
+Copiá el archivo de ejemplo y completá tus valores:
+
+
+cp .env.example .env
+```
+
+Si usás MongoDB local podés dejar los valores por defecto. Si usás Atlas, reemplazá `MONGODB_URI` por tu cadena de conexión.
+
+## 4. Levantar el servidor
+
+
+npm start
+```
+
+Si todo está bien vas a ver en la consola:
+
+```
+Base de datos conectada correctamente
+Servidor escuchando en http://localhost:3000
+```
+
+## 5. Probar los endpoints
+
+Podés usar Postman, Thunder Client (extensión de VS Code) o `curl` desde la terminal. Estos son los pasos en orden, con la respuesta esperada en cada uno.
+
+**Crear un usuario** → `201 Created`
+

 POST http://localhost:3000/api/usuarios \
+  -H "Content-Type: application/json" \
+  -d '{"nombre": "Juan Pérez", "email": "juan@example.com"}'
+```
+
+Copiá el `_id` de la respuesta para usarlo en los pasos siguientes (en los ejemplos aparece como `<ID>`).
+
+**Listar usuarios** → `200 OK`
+

 http://localhost:3000/api/usuarios
+```
+
+**Obtener un usuario por ID** → `200 OK`
+
 http://localhost:3000/api/usuarios/<ID>
+```
+
+**Actualizar un usuario** → `200 OK`
+
+curl -i -X PUT http://localhost:3000/api/usuarios/<ID> \
+  -H "Content-Type: application/json" \
+  -d '{"nombre": "Juan Actualizado"}'
+```
+
+**Eliminar un usuario** → `200 OK`
+

 DELETE http://localhost:3000/api/usuarios/<ID>

+
+## 6. Probar los casos de error
+
+| Caso | Cómo provocarlo | Respuesta esperada |
+| --- | --- | --- |
+| Falta un campo obligatorio | `POST /api/usuarios` con `{"nombre": "Sin email"}` | `400 Bad Request` |
+| Email repetido | `POST /api/usuarios` dos veces con el mismo email | `409 Conflict` |
+| JSON mal formado | `POST /api/usuarios` con un body como `{ nombre: ` | `400 Bad Request` |
+| ID con formato inválido | `GET /api/usuarios/abc123` | `400 Bad Request` |
+| Usuario inexistente | `GET /api/usuarios/000000000000000000000000` | `404 Not Found` |
+| Usuario ya eliminado | Repetir el `DELETE` del paso 5 | `404 Not Found` |
+| Ruta que no existe | `GET /api/no-existe` | `404 Not Found` |

#### Crear un usuario

`POST /api/usuarios`

**Body (JSON):**

```json
{
  "nombre": "Juan Pérez",
  "email": "juan@example.com",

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
