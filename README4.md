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

