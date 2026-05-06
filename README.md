# API REST - Sistema de Gestión de Propiedades

API REST profesional construida con Node.js + Express + PostgreSQL + JWT.

## Setup

### 1. Instalar dependencias
```bash
npm install
```

### 2. Configurar variables de entorno
Crea un archivo `.env` en la raíz:
```env
DATABASE_URL="postgresql://usuario:contraseña@host:5432/nombre_db"
JWT_SECRET="tu_clave_secreta"
PORT=3000
```

### 3. Ejecutar migraciones
```bash
npx prisma migrate deploy
```

### 4. Crear usuario admin
```bash
node seed.js
```

### 5. Iniciar servidor
```bash
npm run dev
```

---

## Cómo obtener el token

```http
POST /api/v1/auth/login
Content-Type: application/json

{
  "email": "admin@test.com",
  "password": "123456"
}
```

Respuesta:
```json
{
  "token": "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9..."
}
```

Usa el token en las rutas protegidas:
```
Authorization: Bearer <token>
```

---

## Endpoints

### Auth
| Método | Ruta | Descripción |
|--------|------|-------------|
| POST | `/api/v1/auth/login` | Obtener token JWT |

### Properties
| Método | Ruta | Auth | Descripción |
|--------|------|------|-------------|
| GET | `/api/v1/properties` | No | Listar propiedades (filtros + paginación) |
| GET | `/api/v1/properties/:id` | No | Obtener propiedad por ID |
| POST | `/api/v1/properties` | ✅ | Crear propiedad |
| PUT | `/api/v1/properties/:id` | ✅ | Actualizar propiedad |
| DELETE | `/api/v1/properties/:id` | ✅ | Eliminar propiedad |

### Filtros y paginación
```
GET /api/v1/properties?location=Medellin&minPrice=100000000&maxPrice=500000000&page=1&limit=5
```

Respuesta:
```json
{
  "data": [],
  "total": 50,
  "page": 1,
  "limit": 5
}
```

---

## Ejemplos

### Crear propiedad
```http
POST /api/v1/properties
Authorization: Bearer <token>
Content-Type: application/json

{
  "title": "Apartamento en Medellín",
  "price": 350000000,
  "location": "El Poblado",
  "available": true
}
```

### Actualizar propiedad
```http
PUT /api/v1/properties/1
Authorization: Bearer <token>
Content-Type: application/json

{
  "title": "Apartamento renovado",
  "price": 400000000,
  "location": "El Poblado",
  "available": false
}
```

---

## Decisiones técnicas

- **Prisma ORM**: elegido por su tipado, migraciones automáticas y facilidad de uso con PostgreSQL
- **Zod**: validación de datos en body, params y query params con mensajes de error claros
- **JWT**: autenticación stateless con expiración de 24h
- **Estructura**: routes → controllers → db, simple y escalable
- **bcryptjs**: hash de contraseñas con salt rounds = 10
