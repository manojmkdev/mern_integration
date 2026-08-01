# CRM Application — MERN Stack (Assignment 14)

A Customer Relationship Management (CRM) app built with MongoDB, Express.js,
React.js, and Node.js. Includes user authentication (register/login with
hashed passwords and JWT tokens), full CRUD for customer records, request
validation, centralized error handling, and a simple Tailwind CSS UI.

## Folder Structure

```
project-root/
├── client/                # React Frontend (Vite)
│   ├── public/
│   └── src/
│       ├── api/           # Axios instance (base URL + auth interceptor)
│       ├── components/    # Navbar, ProtectedRoute, CustomerForm, CustomerList, ErrorAlert
│       ├── pages/
│       │   ├── Register.jsx
│       │   ├── Login.jsx
│       │   └── Userdata.jsx
│       ├── App.jsx
│       └── index.jsx
│
├── server/                 # Node.js / Express Backend
│   ├── controllers/
│   │   ├── UserController.js
│   │   └── CustomerController.js
│   ├── models/
│   │   ├── UserModel.js
│   │   └── CustomerModel.js
│   ├── routes/
│   │   ├── UserRoutes.js
│   │   └── CustomerRoutes.js
│   ├── middleware/
│   │   ├── Auth.js            # JWT verification
│   │   ├── validators.js      # express-validator rules
│   │   ├── errorHandler.js    # centralized error handling
│   │   └── asyncHandler.js    # wraps async controllers
│   ├── config/
│   │   └── db.js              # MongoDB connection
│   ├── .env / .env.example
│   └── app.js
│
└── README.md
```

## Prerequisites

- Node.js (v18+ recommended)
- MongoDB running locally, or a MongoDB Atlas connection string

## Backend Setup

```bash
cd project-root/server
npm install 
# .env is already included for local dev (edit MONGO_URI / JWT_SECRET as needed)
npm run dev
```

The API runs at `http://localhost:5000`.
run 
## Frontend Setup

```bash
cd project-root/client
npm install
npm start
```

The app runs at `http://localhost:3000` and talks to the API at
`http://localhost:5000/api` (configured in `src/api/axios.js`).

## API Endpoints

### Auth

| Method | Endpoint            | Access  | Description                          |
|--------|----------------------|---------|--------------------------------------|
| POST   | /api/auth/register   | Public  | Register a new user (hashed password)|
| POST   | /api/auth/login      | Public  | Login, returns JWT token             |
| GET    | /api/auth/me          | Private | Get logged-in user's profile         |

### Customers (CRM Data)

All customer routes require `Authorization: Bearer <token>` header.

| Method | Endpoint             | Description             |
|--------|----------------------|--------------------------|
| GET    | /api/customers        | Get all customers (for logged-in user) |
| POST   | /api/customers        | Create a new customer   |
| GET    | /api/customers/:id    | Get a single customer   |
| PUT    | /api/customers/:id    | Update a customer       |
| DELETE | /api/customers/:id    | Delete a customer       |

## Validation & Error Handling

- `express-validator` validates registration, login, and customer request bodies.
- All errors flow through a centralized error handler (`middleware/errorHandler.js`)
  which returns a consistent JSON shape: `{ success, message, errors? }`.
- Passwords are hashed with `bcryptjs` before being stored; plain text
  passwords are never saved to the database.
- JWT tokens are signed with a secret from `.env` and verified on every
  protected route via `middleware/Auth.js`.

## Testing with Postman

1. `POST /api/auth/register` with `{ "name", "email", "password" }` → returns a token.
2. `POST /api/auth/login` with `{ "email", "password" }` → returns a token.
3. Copy the token and add header `Authorization: Bearer <token>` for all
   `/api/customers` requests.
4. Test `GET`, `POST`, `PUT`, `DELETE` on `/api/customers`.

## Notes

- The UI uses Tailwind CSS with a plain, minimal style (no animations) as requested.
- Each customer record is tied to the user who created it (`createdBy`), so
  users only see their own customer data.
