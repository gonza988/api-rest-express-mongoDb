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

Prefijo base: /api


Sesiones

POST	/api/sessions/register	Registrar usuario	No
POST	/api/sessions/login	Login (genera JWT + cookie)	No
GET	/api/sessions/current	Usuario autenticado actual	user, organizer, admin
POST	/api/sessions/logout	Cerrar sesión	No
