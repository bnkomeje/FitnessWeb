# Sprint 5 - Project Retrospective

Bosco Ndinda Nkomeje | FitnessWeb | Team Flames | COMP-4002

## 1. What went well during the project?

- **Using the same workouts for two pages.** In Sprint 3, I separated my workout code into a hook, a service and a repository. That made my work easier in Sprint 4 when I replaced the mock workouts with data from our Express API. Since Search already used the same list as Workouts, I only had to change where that list came from.

- **Checking that a workout was actually saved.** In Sprint 4, I created the Workout table using Prisma and added starter workouts. I remember checking Prisma Studio after adding a workout and then refreshing the app to see if it was still there. Seeing the same workout in both places helped me understand what happened after I clicked Add Workout.

- **Bringing our work together.** I felt Taranpreet and I worked best when we could check our features together on `develop`. My Workouts pull request (#36) was merged in Sprint 4. In Sprint 5, Taranpreet had already set up Clerk and created a way to find the signed-in user in our database. I could use that same code to connect a workout to its owner.

## 2. What could have gone better?

- **Checking navigation earlier.** In one of the earlier sprints, I created the Help page, but clicking Help still took me to Home. I had added the page and left the navigation link pointing to `/`. I fixed it by changing the link to `/help` and checking the route in `App.tsx`. I could have caught that sooner by opening the page from the menu.

- **Getting the backend running after a merge.** I think we lost the most time in Sprint 4 getting the merged app running on our computers. Another Docker project was using port 5433 on mine. Later, after I pulled `develop`, my Prisma Client did not recognize Taranpreet’s new FitnessTip model. That stopped the whole backend from starting, so I could not test Workouts either.

- **Changing too many files before running a build.** In Sprint 5, I updated `useWorkouts` to pass a Clerk token while the service still expected no arguments. I also used `isPersonal` in the workout table before adding it to the Workout type. I had to go back through several files to see which changes I had missed.

## 3. What did I learn, and how will I use it in future projects?

- **Run the app after pulling shared changes.** In Sprint 4, I set a goal to check the setup after a merge. I want to keep that habit. When a teammate changes the database, I’ll check the Docker port, apply the migrations, regenerate Prisma Client and make sure I can load the workout list before starting another feature.

- **Check who can find a saved workout.** My Sprint 4 test was to add a workout and find it again after refreshing. Sprint 5 gave me another question to ask. Can someone else find it too? I’ll create a workout with a unique name under one account, switch accounts and search for it. I’ll also check that the second account cannot open, rename or delete it using its ID.

- **Review one working change at a time.** Next time, I’ll get one action working from the page to the database before moving on. For example, I’ll check that renaming a workout updates both Workouts and Search after a refresh. Then I’ll try a blank name and make sure the original name stays. I’ll put both results in the pull request so my teammate knows exactly what to check.
