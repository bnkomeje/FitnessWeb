## Contribution - Bosco Ndinda Nkomeje

### Personal Workouts and Session Management

- Integrated Clerk authentication with the Workouts feature.
- Connected personal workouts to authenticated database users.
- Updated the Prisma schema and created a database migration.
- Implemented authenticated GET, POST, PUT and DELETE requests.
- Added ownership checks to prevent users from accessing or
  modifying another user's personal workouts.
- Updated the Search page to display workouts available to
  the current user.
- Restricted workout creation, editing and deletion to
  authenticated owners.
- Added session management to clear previous user information
  when accounts change.
- Updated the Help page and Swagger documentation.

### Guest Functionality

Guests can view shared workouts, search for exercises,
watch workout videos and use the completion counter.

### Authenticated User Functionality

Authenticated users can create personal workouts, edit their
own workout names, delete personal workouts and search through
their available workout list.

Each personal workout is associated with the authenticated
user's database ID. The backend verifies ownership before
allowing modification or deletion.

### Authentication and Authorization

Clerk manages user authentication and provides session tokens.
The frontend sends these tokens through the Authorization header.

The backend uses Clerk middleware to verify the session and
retrieve the authenticated user's Clerk ID. The application
then uses Prisma to retrieve the corresponding database user.

Shared workouts have a null userId. Personal workouts contain
the database ID of their owner.

### Testing Personal Workout Privacy

1. Open the application as a guest.
2. Confirm shared workouts are visible.
3. Log in using the first account.
4. Create a personal workout.
5. Refresh and verify that the workout remains available.
6. Log out and sign in using a different account.
7. Confirm that the previous user's workout is unavailable.
8. Verify that users can edit and delete their own workouts.