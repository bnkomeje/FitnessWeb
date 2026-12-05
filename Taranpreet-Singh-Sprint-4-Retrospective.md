# Sprint 4 Retrospective – Taranpreet Singh

**Project:** FitnessWeb  
**Team:** Flames

## 1. What went well?

The architecture we created in Sprint 3 provided a good starting point for Sprint 4. Our hooks, services, and repositories were already separated, which made connecting the frontend to the backend easier. My main responsibility in Sprint 4 was to move the Fitness Tips feature from temporary frontend data to a SQL database using Prisma. I successfully completed this implementation.

We used Express, TypeScript, Prisma and npm workspaces to manage the frontend and backend applications.

## 2. What could go better?

Moving from a frontend application to a full-stack application required more planning and testing. Database configuration, Prisma migrations, API validation and frontend integration were some of the challenges we faced during sprint 4.

Based on our previous sprint, we improved our communication before changing shared files to avoid merge conflicts. However, we could have spent more time testing our features together after merging instead of focusing mainly on individual features.

## 3. What did I improve?

### Goal 1 – Git and pull request management

During Sprint 4, I created one pull request per issue and explained any branch dependencies in the pull request description. Before requesting a merge, I checked git status, git log and the changed files

**Success criteria:** At least 90% of my pull requests included these checks before the Sprint 4 deadline

### Goal 2 – Backend development and testing

I created backend routes, controllers, services and validation for my Fitness Tips feature. I tested each endpoint with valid and invalid requests before connecting it to the frontend

**Success criteria:** 100% of my Fitness Tips API endpoints were tested

### Goal 3 – Database and data persistence

I created a FitnessTip model in the Prisma schema, completed the required migration and connected my service to the database. I also updated my frontend repository to communicate with the backend

**Success criteria:** All four CRUD operations worked successfully and added, edited and deleted fitness tips remained consistent after refreshing or restarting the application

### Goal 4 – Code architecture

I applied the instructor’s feedback from Sprint 3 by keeping business validation in the service layer, avoiding duplicate form state and using the appropriate custom hooks

**Success criteria:** I reviewed 100% of my changed Fitness Tips files against these architecture requirements before requesting the final merge

### Goal 5 – Team communication and integration

I communicated with my teammate Bosco before changing shared files, including the Prisma schema, backend configuration and application routes

**Success criteria:** I completed at least three team progress discussions during Sprint 4 and performed at least two integrated application tests before the final submission

### Goal 6 – Final testing

I tested my Fitness Tips feature together with my teammate’s features instead of testing only my individual code.

**Success criteria:** Both frontend and backend TypeScript builds passed without errors, and all Fitness Tips CRUD operations worked in the integrated application at least one day before submission.

## 4. Conclusion

My main goal for Sprint 4 was to connect the Fitness Tips feature to a working backend and database while maintaining clean architecture. I measured my progress through pull requests, API testing, database migrations, data persistence and integrated application testing.

Overall, I successfully completed my Sprint 4 responsibilities, improved my full-stack development skills and gained practical experience with backend development and database integration.
