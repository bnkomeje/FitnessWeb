# FitnessWeb – Sprint 4

## About the Project

FitnessWeb is a fitness web application that allows users to view, add, edit, delete and search for workouts. Users can also watch workout videos.

In Sprint 4, we connected the front-end to the back-end and added a database to store data permanently instead of using mock data.

## Contribution – Bosco Ndinda Nkomeje

During this sprint, I worked on the workout and search features.

- Created the back-end using Express and TypeScript.
- Set up a PostgreSQL database using Docker.
- Installed and configured Prisma.
- Created the workout database schema, migration and seed data.
- Created API endpoints for adding, viewing, updating and deleting workouts.
- Connected the front-end to the back-end using Fetch.
- Updated the workout repository, service and custom hook.
- Removed mock workout data so that front end rely on database.
- Updated the Add Workout and Search pages.
- Configured and tested CORS.
- Tested the API using Postman.
- Used Prisma Studio to check the data stored in the database.
- Fixed TypeScript errors and successfully built both applications.

Swagger link: http://localhost:3004/api-docs/


## How the Front-end and Back-end Integration Works on the workout 

The user opens the application and performs an action, such as adding, editing, deleting or viewing workouts.The custom hook useWorkouts.tsx  manages the workout data and calls the front-end service.
The front-end service workoutService.tsx handles the logic and calls the repository.The front-end repository workoutRepo.tsx` uses Fetch to send requests to the back-end.
The back-end receives the request, and the CORS middleware checks if the request comes from an allowed origin.
The route sends the request to the correct controller.
The controller receives the request and calls the back-end service.
The back-end service uses Prisma to communicate with the PostgreSQL database. The database stores, retrieves, updates or deletes the workout data depending on the request.
-The back-end sends the response to the front-end in JSON format.
-The front-end updates the page and displays the updated workout data to the user.

With this integration, the front-end no longer relies on mock data. All workout records are stored in the PostgreSQL database and can still be accessed after refreshing the page or restarting the application.


## Contribution - Taranpreet Singh

- Created the Fitness Tips database model and migration.
- Added API routes, services, controllers and validation.
- Connected Fitness Tips to the database.
- Tested adding, editing and deleting tips.
- Tested data persistence after refreshing.
- Reviewed Bosco's code and implemented his feedback.
- Added Fitness Tips Swagger documentation.
- Created the Goals database model and migration.
- Added Goals API routes, validation and Swagger documentation.
- Connected the Goals page to the database.
- Fixed the issue where goals disappeared after refreshing.
- Tested Workouts, Fitness Tips and Goals together.
- Verified both frontend and backend builds.

### Completed Kanban Items

- #38 - Integrate Fitness Tips with PostgreSQL
- #39 - Integrate Goals with PostgreSQL

## Project Setup

Install dependencies and start Docker:

npm ci
docker compose up -d

Create `.env` in `apps/backend`:

DATABASE_URL="postgresql://postgres:password@localhost:5433/fitnessweb?schema=public"
PORT=3004

Create `.env` in `apps/frontend`:

VITE_API_URL=http://localhost:3004/api/v1

Run the database migration, seed and backend:

cd apps/backend
npx prisma migrate dev
npx prisma db seed
npm start

Start the frontend in another terminal from the project root:

cd apps/frontend
npm run dev

Frontend: http://localhost:5173

Swagger: http://localhost:3004/api-docs


## Technologies Used

- React
- TypeScript
- Express
- Node.js
- PostgreSQL
- Prisma
- Docker
- Postman


## Team Members

- Bosco Ndinda Nkomeje
- Taranpreet Singh

