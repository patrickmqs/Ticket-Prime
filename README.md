# TicketPrime

Event management and ticket sales system. The project covers the full cycle: REST API with authentication, relational database, and integrated responsive frontend.

---

## About the project

TicketPrime was developed as a group project during a Software Engineering course. The goal was to build a real, functional system — not just a basic CRUD, but something with role-based authentication, business rules, and a production deployment.

This version is a portfolio adaptation: the documentation was rewritten and the code was organized so that anyone can clone and run it without difficulty.

The original group repository is at: https://github.com/svfaca/DevsMentais-TicketPrime

---

## Features

- Event creation and editing by administrators
- Ticket reservation with seat selection
- Discount coupon application at checkout
- Real-time available seat tracking per event
- Separate authentication for regular users and administrators
- Profile picture upload
- Reservation cancellation
- View purchased tickets

---

## Technologies

| Layer            | Technology                          |
| ---------------- | ----------------------------------- |
| Backend          | ASP.NET Core (.NET 8), Minimal APIs |
| ORM              | Dapper                              |
| Database         | PostgreSQL                          |
| Authentication   | JWT with HMAC-SHA256                |
| Documentation    | Swagger / OpenAPI                   |
| Frontend         | HTML5, CSS3, Vanilla JavaScript     |
| Containerization | Docker (multi-stage build)          |
| Deploy           | Railway                             |

---

## Goal

Practice end-to-end web system development: database modeling, role-based access control API, frontend-backend integration, and production environment configuration. The focus was on making it work, not on simplifying it.

---

## Running locally

**Prerequisite:** [Docker Desktop](https://www.docker.com/products/docker-desktop/)

```bash
git clone https://github.com/seu-usuario/TicketPrime.git
cd TicketPrime
docker-compose up --build
```

That's it. The API starts at `http://localhost:8080` with the database already configured.  
The schema is created automatically on the first run.

### Creating the first administrator

With the containers running, execute:

```bash
curl -X POST http://localhost:8080/api/auth/bootstrap-admin \
  -H "Content-Type: application/json" \
  -d "{\"chaveInstalacao\":\"dev-bootstrap-key\",\"cpf\":\"12345678901\",\"nome\":\"Admin\",\"email\":\"admin@email.com\",\"senha\":\"SuaSenha123\"}"
```

### Frontend

Open `src/frontend/index.html` in your browser.

### Tests

```bash
cd tests/TicketPrime.Tests
dotnet test
```

---

## API Endpoints

### Public

| Method | Route                                 | Description                      |
| ------ | ------------------------------------- | -------------------------------- |
| `GET`  | `/api/eventos`                        | List all events                  |
| `GET`  | `/api/eventos/publico`                | List events from active admins   |
| `GET`  | `/api/eventos/{id}/assentos-ocupados` | Occupied seats for an event      |
| `POST` | `/api/auth/register`                  | Create user account              |
| `POST` | `/api/auth/login`                     | Login (CPF or e-mail + password) |
| `POST` | `/api/auth/bootstrap-admin`           | Create the first administrator   |

### Authenticated — user

| Method   | Route                | Description                             |
| -------- | -------------------- | --------------------------------------- |
| `GET`    | `/api/me`            | Authenticated user data                 |
| `PUT`    | `/api/me`            | Update profile                          |
| `DELETE` | `/api/me`            | Delete account                          |
| `POST`   | `/api/me/foto`       | Upload profile picture                  |
| `POST`   | `/api/reservas`      | Create reservation with optional coupon |
| `GET`    | `/api/reservas`      | List my reservations                    |
| `DELETE` | `/api/reservas/{id}` | Cancel reservation                      |

### Authenticated — administrator

| Method   | Route                      | Description                  |
| -------- | -------------------------- | ---------------------------- |
| `POST`   | `/api/eventos`             | Create event                 |
| `PUT`    | `/api/eventos/{id}`        | Edit event                   |
| `DELETE` | `/api/eventos/{id}`        | Delete event                 |
| `POST`   | `/api/cupons`              | Create discount coupon       |
| `GET`    | `/api/cupons`              | List administrator's coupons |
| `POST`   | `/api/auth/register-admin` | Create new administrator     |

---

## Environment variables

See the [.env.example](.env.example) file for the full list of required variables.

---

## Note

This repository is a portfolio-adapted version. The project was originally built as a group effort and the full source code is available at: https://github.com/svfaca/DevsMentais-TicketPrime
