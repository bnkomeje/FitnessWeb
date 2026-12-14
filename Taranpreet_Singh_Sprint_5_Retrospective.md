# Sprint 5 - Project Retrospective

Taranpreet Singh | FitnessWeb | Team Flames | COMP-4002

## 1. What went well during the project?

- **Reusing my work in two forms.** In Sprint 3, I made a hook called `useFormInput` to keep track of what someone typed and clear the field after they added a fitness tip. I used the same hook in the Workout Form. That was when I really understood why we were splitting up our code. I had a working example from my own feature that I could use somewhere else in FitnessWeb.

- **Moving Fitness Tips to the database.** In Sprint 4, I added the `FitnessTip` model in Prisma and ran a migration to create the table. I then changed `fitnessTipsRepository.ts` to get tips from our Express API. Since I had already separated the page, validation and data in Sprint 3, I could change how the tips were saved without rewriting the form.

- **Making pull requests easier to review.** I think our team worked best in Sprint 4 when we started talking before changing shared files. I opened one pull request per issue. If one branch needed changes from another, I wrote that in the description. That helped my teammates see what to review first and which changes belonged together.

## 2. What could have gone better?

- **Working on the same file in different branches.** In Sprint 3, I changed `FitnessTipsPage.tsx` on one branch for the form hook and on another for validation. I ran into a merge conflict and had to combine both changes by hand. I then had to check that the form still cleared after adding a valid tip and rejected an empty one. I could have saved time by bringing the first change into the second branch earlier.

- **Agreeing on the folder structure.** I felt we worked least efficiently in Sprint 3 when we started coding before agreeing on a folder structure. Bosco and I were doing similar work, but I used a folder called `repositories` and he used `apis`. We had to compare our branches to figure out that both folders served the same purpose. A quick look at one example together before we started would have helped us follow the same structure.

- **Testing how someone actually uses the app.** At first, I could add a fitness tip and see it on the page. When I left the page and came back, it was gone. I fixed that in Sprint 3 by moving the tips into `App.tsx`. In Sprint 4, I tested each API endpoint with valid and invalid data, but we still spent too little time checking the full app together after merging.

## 3. What did I learn, and how will I use it in Sprint 5 and future projects?

- **Agree on shared files first.** The folder mix-up with Bosco taught me to compare one example before we both start coding. Before I edit any shared Clerk files in Sprint 5, I'll go over the login and logout changes with my team. I'll list each shared file on our board with one person responsible for it. I'll ask a teammate to check the list before I start.

- **Test with two accounts.** In Sprint 4, I checked whether a tip was saved. In Sprint 5, I also need to check who can see it. I'll send the Clerk session token when loading personal tips and use the signed-in user's ID on the backend. Before opening my pull request, I'll save a different tip under each of two accounts. Both accounts should show their own tip and neither should show the other person's tip. I'll include both results in the pull request.

- **Test the whole app after merging.** The disappearing tips taught me to check what happens after I leave a page. Before the final review, I'll run three checks with a teammate on the merged app. A guest should see general tips, a signed-in user should still see their personal tips after a refresh, and signing out should hide the personal list. I'll record each result on our board and retest any failed check before the review. In future projects, I'll use the same approach whenever a feature saves personal data.

