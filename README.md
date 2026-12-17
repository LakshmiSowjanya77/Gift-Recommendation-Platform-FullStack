# Giftly: Gift Recommendation Platform

Giftly helps people find the right gift. The user answers a few questions (occasion, age, gender, budget), picks the categories they like, and the app returns a ranked list of gifts with a score and a short reason for each one. A logged-in user can then place an order.

The backend is split into four Spring Boot microservices. The frontend is a React single-page app.

<!-- Add screenshots here, for example:
![Home page](docs/screenshots/home.png)
![Recommendations](docs/screenshots/recommendations.png)
-->

## Features

- Sign up and log in with JWT authentication and role-based access (`USER` and `ADMIN`)
- Step-by-step gift finder: questions, then categories, then ranked results, then an order form
- Rule-based recommendation engine with a score and a plain-language reason for every result
- Admin-only APIs to create, update and soft-delete gifts and to create categories, including image upload
- Orders that save the gift name and the price at the time of purchase
- Validation on all request bodies and a consistent JSON error format

## Architecture

| Service | Port | Database | Responsibility |
|---|---|---|---|
| React app (Vite) | 5173 | none | User interface |
| auth-service | 8082 | `gift_auth_db` | Signup, login, JWT, current user |
| gift-service | 8081 | `gift_recommendation_db` | Gifts, categories, image upload and serving |
| recommendation-service | 8083 | none | Scores and ranks gifts; calls gift-service with OpenFeign |
| order-service | 8084 | `gift_orders_db` | Orders; calls gift-service with OpenFeign |

- The frontend calls each service directly on its own port. There is no API gateway.
- Each service has its own MySQL database, except the recommendation service, which stores nothing.
- All four services validate the same JWT using a shared signing secret, so none of them needs to call the auth service.

## Tech stack

| Layer | Technologies |
|---|---|
| Frontend | React 19, Vite, React Router, Context API, Axios, Tailwind CSS, Lucide icons |
| Backend | Java 21, Spring Boot 3, Spring Security, Spring Data JPA (Hibernate), Spring Cloud OpenFeign, Bean Validation, Lombok |
| Auth | JWT (JJWT 0.12), BCrypt password hashing |
| Database | MySQL |
| Build tools | Maven (wrapper included), npm |

## How recommendations work

1. Only gifts that match the chosen **occasion** are considered (a strict filter).
2. Each remaining gift earns points:

| Check | Points |
|---|---|
| Gift's category is one of the selected categories | 40 |
| Gift's gender matches the request, or the gift is `UNISEX` | 25 |
| The recipient's age is within the gift's min and max age | 20 |
| The gift's price is within the budget | 15 |

3. Gifts with a score of 0 are dropped, and the rest are sorted from highest to lowest. Each result includes a `reason` such as "Matches selected category, Within your budget".

## API overview

All services return JSON. The gift, recommendation and order services wrap successful responses as `{ "success": true, "message": "...", "data": ... }`.

### auth-service (port 8082)

| Method | Endpoint | Access | Description |
|---|---|---|---|
| POST | `/api/auth/signup` | public | Create an account (role `USER`) and return a token |
| POST | `/api/auth/login` | public | Log in and return a token |
| GET | `/api/auth/me` | logged in | Current user's profile |

### gift-service (port 8081)

| Method | Endpoint | Access | Description |
|---|---|---|---|
| GET | `/api/gifts` | public | All active gifts |
| GET | `/api/gifts/{id}` | public | One gift |
| GET | `/api/gifts/category/{categoryId}` | public | Active gifts in a category |
| POST | `/api/gifts` | ADMIN | Create a gift (multipart: `gift` JSON part and `image` file) |
| PUT | `/api/gifts/{id}` | ADMIN | Update a gift (multipart, image optional) |
| DELETE | `/api/gifts/{id}` | ADMIN | Soft delete (marks the gift `INACTIVE`) |
| GET | `/api/categories` | public | All categories |
| GET | `/api/categories/{id}` | public | One category |
| POST | `/api/categories` | ADMIN | Create a category |
| GET | `/images/{file}` | public | Uploaded gift images |

### recommendation-service (port 8083)

| Method | Endpoint | Access | Description |
|---|---|---|---|
| POST | `/api/recommendations` | logged in | Ranked gifts for the given answers |

Request body:

```json
{
  "occasion": "BIRTHDAY",
  "age": 25,
  "gender": "FEMALE",
  "budget": 5000,
  "categoryIds": [1, 2]
}
```

Allowed values: `occasion` is `BIRTHDAY`, `MARRIAGE` or `DIWALI`; `gender` is `MALE`, `FEMALE` or `UNISEX`.

### order-service (port 8084)

| Method | Endpoint | Access | Description |
|---|---|---|---|
| POST | `/api/orders` | logged in | Place an order (the user id is read from the JWT) |
| GET | `/api/orders/{id}` | owner or ADMIN | One order |
| GET | `/api/orders/user/{userId}` | owner or ADMIN | A user's orders |
| PATCH | `/api/orders/{id}/status?status=SHIPPED` | ADMIN | Update order status (`PENDING`, `CONFIRMED`, `SHIPPED`, `DELIVERED`, `CANCELLED`) |

## Getting started

### Prerequisites

- Java 21
- Node.js 20.19 or newer, and npm
- MySQL 8 running on `localhost:3306`

### 1. Create the databases

Hibernate creates the tables automatically (`ddl-auto=update`), but not the databases:

```sql
CREATE DATABASE gift_auth_db;
CREATE DATABASE gift_recommendation_db;
CREATE DATABASE gift_orders_db;
```

### 2. Set the secrets

The database password and the JWT secret are read from environment variables. Use the **same** `JWT_SECRET` for all four services, at least 32 characters long.

macOS / Linux:

```bash
export DB_PASSWORD="your-mysql-password"
export JWT_SECRET="a-long-random-secret-at-least-32-characters"
```

Windows PowerShell:

```powershell
$env:DB_PASSWORD = "your-mysql-password"
$env:JWT_SECRET  = "a-long-random-secret-at-least-32-characters"
```

If you use an IDE, add the same two variables to each service's run configuration. The MySQL username defaults to `root` in each `application.properties`.

### 3. Start the backend services

Open one terminal per service, from the repository root:

```bash
cd backend/auth-service            && ./mvnw spring-boot:run   # :8082
cd backend/gift-service            && ./mvnw spring-boot:run   # :8081
cd backend/recommendation-service  && ./mvnw spring-boot:run   # :8083
cd backend/order-service           && ./mvnw spring-boot:run   # :8084
```

On Windows use `mvnw.cmd spring-boot:run`. Uploaded images are saved under `uploads/images/`, relative to the folder you start the gift service from.

### 4. Start the frontend

```bash
cd frontend
npm install
npm run dev
```

Open http://localhost:5173.

### 5. Create an admin and add sample data

New accounts are always created as `USER`. To manage gifts you need an admin:

1. Sign up through the app.
2. Promote that account in MySQL:
   ```sql
   UPDATE gift_auth_db.users SET role = 'ADMIN' WHERE email = 'you@example.com';
   ```
3. Log in again so your new token carries the `ADMIN` role, and copy the token.
4. Create categories. The frontend has pictures for `Technology`, `Jewelry`, `Chocolates`, `Sweets` and `Home & Decor` (matched by name; other names get a default picture):
   ```bash
   curl -X POST http://localhost:8081/api/categories \
     -H "Authorization: Bearer <ADMIN_TOKEN>" \
     -H "Content-Type: application/json" \
     -d '{"name":"Jewelry","status":"ACTIVE"}'
   ```
5. Create a gift (multipart: a JSON part named `gift` and a file part named `image`):
   ```bash
   curl -X POST http://localhost:8081/api/gifts \
     -H "Authorization: Bearer <ADMIN_TOKEN>" \
     -F 'gift={"name":"Rose Gold Bracelet","description":"Elegant bracelet","price":3499,"categoryId":1,"occasion":"BIRTHDAY","gender":"FEMALE","minAge":18,"maxAge":50,"status":"ACTIVE"};type=application/json' \
     -F 'image=@bracelet.jpg'
   ```

You can also do this with Postman by using form-data and setting the `gift` part's content type to `application/json`.

## Frontend routes

| Route | Page |
|---|---|
| `/` | Home |
| `/find-a-gift` | Questions: occasion, age, gender, budget |
| `/categories` | Pick one or more categories (loaded from the backend) |
| `/recommendations` | Ranked results |
| `/gift-detail` | Gift details and the order form |
| `/login`, `/signup` | Authentication |

## Project structure

```
Gift-Recommendation-Platform/
├── backend/
│   ├── auth-service/            # signup, login, JWT, current user
│   ├── gift-service/            # gifts, categories, image upload and serving
│   ├── recommendation-service/  # scoring engine, calls gift-service via Feign
│   └── order-service/           # orders, calls gift-service via Feign
└── frontend/                    # React + Vite app
    └── src/
        ├── api/                 # one Axios client per service (token interceptor)
        ├── context/             # AuthContext (login state)
        ├── components/          # Navbar
        └── pages/               # Home, Questions, Categories, Recommendations, GiftDetail, Login, Signup
```

## Security notes

- Passwords are hashed with BCrypt.
- Tokens are signed with HMAC-SHA and carry the user id, role, email and expiry (24 hours).
- A custom `OncePerRequestFilter` in each service validates the token and sets the user in Spring Security's context.
- The order service reads the user id from the token, never from the request body.
- CORS allows `http://localhost:5173` and `http://localhost:3000` in development.

## Known limitations and roadmap

- No API gateway or service discovery. Service URLs (`localhost` ports) are fixed in the Feign clients and in `frontend/src/api`.
- No admin screen in the frontend yet. Gifts and categories are managed through the API.
- The API for a user's order history exists, but there is no "My orders" page yet.
- Uploaded images are stored on the local disk. For deployment they should move to cloud storage.
- The token is kept in `localStorage`.
