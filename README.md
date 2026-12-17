# FitnessWeb - Sprint 5

## About the Project

In Sprint 5, we added user authentication using Clerk. Users can register, log in and log out. Guests can view general fitness tips, while logged-in users can manage their own personal tips.

## Contribution - Taranpreet Singh

- Set up Clerk authentication on the frontend and backend.
- Added login, registration and logout.
- Created the User model and database migrations.
- Connected fitness tips to logged-in users.
- Added session tokens to API requests.
- Added ownership checks for personal fitness tips.
- Improved the Fitness Tips page design.
- Added JSDoc comments based on Sprint 4 feedback.
- Updated Swagger documentation.
- Tested authentication and personal tips using two accounts.
- Tested both frontend and backend builds.

## Local Setup

Install Node.js and start Docker Desktop.

Create a Clerk application with email login enabled.

Create `.env` in `apps/backend`:

```env
DATABASE_URL="postgresql://postgres:password@localhost:5433/fitnessweb?schema=public"
PORT=3004
FRONTEND_URL=http://localhost:5173
CLERK_PUBLISHABLE_KEY=your_publishable_key
CLERK_SECRET_KEY=your_secret_key
```

Create `.env` in `apps/frontend`:

```env
VITE_API_URL=http://localhost:3004/api/v1
VITE_CLERK_PUBLISHABLE_KEY=your_publishable_key
```

Replace the Clerk keys with your actual keys.

Install dependencies and start Docker:

```bash
npm ci
docker compose up -d
```

Run database migrations, seed and start the backend:

```bash
cd apps/backend
npx prisma migrate deploy
npx prisma generate
npx prisma db seed
npm start
```

Start the frontend in another terminal from the project root:

```bash
cd apps/frontend
npm run dev
```

Frontend: http://localhost:5173

Backend: http://localhost:3004

Swagger: http://localhost:3004/api-docs

## Technologies Used

- React
- TypeScript
- Express
- Node.js
- PostgreSQL
- Prisma
- Docker
- Clerk
- Swagger

## Team Members

- Bosco Ndinda Nkomeje
- Taranpreet Singh