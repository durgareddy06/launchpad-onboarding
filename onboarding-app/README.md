# 🚀 LaunchPad — User Onboarding Flow

A complete MERN stack onboarding application with authentication, fake payment simulation, and a multi-step onboarding form.

---

## 📸 User Journey

```
Sign Up → Fake Payment (₹4,999) → Onboarding Form → Welcome Dashboard
```

Each step is protected — users cannot skip ahead, and progress is persisted across sessions.

---

## 🛠️ Tech Stack

| Layer      | Technology                              |
|------------|-----------------------------------------|
| Frontend   | React 18 + Vite, Tailwind CSS, Framer Motion |
| Backend    | Node.js + Express (ESM)                |
| Database   | MongoDB + Mongoose                     |
| Auth       | JWT (httpOnly cookies + localStorage)  |
| Security   | bcryptjs password hashing              |

---

## 📁 Project Structure

```
launchpad-onboarding/
├── client/                  # React + Vite frontend
│   ├── src/
│   │   ├── components/      # Reusable UI components
│   │   ├── context/         # AuthContext (global state)
│   │   ├── pages/           # SignupPage, LoginPage, PaymentPage, OnboardingPage, DashboardPage
│   │   └── utils/           # Axios API instance
│   └── ...config files
├── server/                  # Express backend
│   ├── config/              # MongoDB connection
│   ├── middleware/          # JWT auth middleware
│   ├── models/              # User Mongoose model
│   └── routes/              # auth.js, user.js
├── .env.example
├── .gitignore
└── README.md
```

---

## ⚡ Quick Start

### Prerequisites

- **Node.js** v18 or higher
- **MongoDB** running locally (`mongod`) OR a MongoDB Atlas URI

---

### 1. Clone the repository

```bash
git clone https://github.com/YOUR_USERNAME/launchpad-onboarding.git
cd launchpad-onboarding
```

---

### 2. Set up environment variables

```bash
# Create the server .env file from the example
cp .env.example server/.env
```

Now open `server/.env` and fill in your values:

```env
PORT=5000
MONGO_URI=mongodb://localhost:27017/onboarding-app
JWT_SECRET=your_super_secret_jwt_key_change_this_to_something_long
JWT_EXPIRES_IN=7d
CLIENT_URL=http://localhost:5173
NODE_ENV=development
```

> ⚠️ **Never commit your `.env` file.** It's already in `.gitignore`.

---

### 3. Install dependencies

Install server and client dependencies separately:

```bash
# Install server dependencies
cd server
npm install

# Install client dependencies
cd ../client
npm install
```

---

### 4. Run the project

Open **two terminal windows**:

**Terminal 1 — Backend:**
```bash
cd server
npm run dev
```
Server starts at `http://localhost:5000`

**Terminal 2 — Frontend:**
```bash
cd client
npm run dev
```
Client starts at `http://localhost:5173`

Then open **http://localhost:5173** in your browser.

---

## 🌍 Environment Variables Reference

| Variable        | Required | Description                                       | Example                          |
|-----------------|----------|---------------------------------------------------|----------------------------------|
| `PORT`          | No       | Port for Express server                           | `5000`                           |
| `MONGO_URI`     | ✅ Yes   | MongoDB connection string                         | `mongodb://localhost:27017/app`  |
| `JWT_SECRET`    | ✅ Yes   | Secret key for signing JWTs — make this long!     | `my_super_secret_key_abc123xyz`  |
| `JWT_EXPIRES_IN`| No       | Token expiry duration                             | `7d`                             |
| `CLIENT_URL`    | No       | Frontend URL for CORS                             | `http://localhost:5173`          |
| `NODE_ENV`      | No       | Environment (`development` or `production`)       | `development`                    |

---

## 🔒 Security Features

- **Passwords** are hashed using `bcryptjs` with 10 salt rounds — never stored in plain text
- **JWTs** are stored in `localStorage` and also sent as `httpOnly` cookies
- **Duplicate emails** are rejected at both server and database level (unique index)
- **Input validation** on all fields (email format, password length, required fields)
- **Protected routes** on both frontend (React Router guards) and backend (JWT middleware)
- **Payment bypass prevention** — the onboarding route checks `hasPaid` server-side

---

## 🗺️ API Endpoints

### Auth (`/api/auth`)

| Method | Endpoint    | Body                          | Description          |
|--------|-------------|-------------------------------|----------------------|
| POST   | `/signup`   | `{ name, email, password }`   | Create new account   |
| POST   | `/login`    | `{ email, password }`         | Login                |
| POST   | `/logout`   | —                             | Logout (clears cookie) |
| GET    | `/me`       | —                             | Get current user     |

### User (`/api/user`) — all require JWT

| Method | Endpoint      | Body                                        | Description           |
|--------|---------------|---------------------------------------------|-----------------------|
| POST   | `/pay`        | —                                           | Simulate payment      |
| POST   | `/onboarding` | `{ collegeName, graduationYear, careerGoal }` | Save onboarding data |

---

## 🧭 Protected Route Logic

| Page          | Guard                                    |
|---------------|------------------------------------------|
| `/signup`     | Redirect to dashboard if already logged in |
| `/login`      | Redirect to dashboard if already logged in |
| `/payment`    | Must be logged in                        |
| `/onboarding` | Must be logged in **and** `hasPaid=true` |
| `/dashboard`  | Must be logged in                        |

After login, users are automatically redirected to the correct step based on their progress (`hasPaid`, `hasCompletedOnboarding`).

---

## 🎬 Video Demo

> [Link to 1–2 minute screen recording showing the full flow]

---

## 📝 Notes

- The payment is **100% simulated** — clicking "Pay ₹4,999" just sets `hasPaid: true` in MongoDB. No real payment gateway is used.
- Two users will never see each other's data — all data is scoped to the authenticated user's `_id`.
- Refreshing on any page keeps you in the correct state — progress is persisted in MongoDB.
