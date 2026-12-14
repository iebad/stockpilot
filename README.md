# StockPilot

StockPilot is a full-stack inventory and sales management SaaS application designed for business owners and their staff. It provides a centralized platform for managing products, tracking sales, monitoring business performance, managing staff permissions, and handling business operations.

## Features

- Owner and staff authentication
- Password reset and OTP verification
- Product inventory management
- Sales and revenue tracking
- Analytics dashboards
- Role-based staff permissions
- Owner profile and application settings
- Real-time notifications with Socket.IO
- Contact form and email notifications
- Cloudinary image uploads

## Tech stack

**Frontend**

- React 19
- Vite
- React Router
- Redux Toolkit
- Tailwind CSS
- Recharts
- Axios
- Socket.IO client

**Backend**

- Node.js
- Express
- MongoDB and Mongoose
- JSON Web Tokens
- Socket.IO
- Cloudinary
- Nodemailer

## Project structure

```text
.
├── client/     # React and Vite frontend
├── server/     # Express API and Socket.IO server
└── package.json
```

## Prerequisites

- Node.js 18 or newer
- npm
- A MongoDB database
- A Cloudinary account
- An SMTP email account

## Installation

Install dependencies for the root package and both applications:

```bash
npm install
npm install --prefix client
npm install --prefix server
```

## Environment variables

Copy the example environment files:

```bash
cp server/.env.example server/.env
cp client/.env.example client/.env
```

Configure `server/.env`:

| Variable | Description |
| --- | --- |
| `PORT` | Backend server port |
| `MONGO_URI` | MongoDB connection string |
| `JWT_SECRET` | Secret used to sign authentication tokens |
| `SMTP_USER` | SMTP account username |
| `SMTP_PASS` | SMTP account password or app password |
| `CLOUDINARY_CLOUD_NAME` | Cloudinary cloud name |
| `CLOUDINARY_API_KEY` | Cloudinary API key |
| `CLOUDINARY_API_SECRET` | Cloudinary API secret |

Configure `client/.env`:

| Variable | Description |
| --- | --- |
| `VITE_API_URL` | Express API base URL |

For local development:

```text
VITE_API_URL=http://localhost:3000
```

## Running locally

Start both frontend and backend from the repository root:

```bash
npm run dev
```

- Frontend: `http://localhost:5173`
- Backend: `http://localhost:3000`
- Health check: `http://localhost:3000/health`

You can also run each package separately:

```bash
npm run dev --prefix server
npm run dev --prefix client
```

## API routes

The SaaS backend exposes routes under `/api`, including authentication, products, sales, contact, staff, analytics, notifications, and settings. The health endpoint is available at `/health`.

## Production build

Build the frontend:

```bash
npm run build --prefix client
```

The generated static files are written to `client/dist`.
