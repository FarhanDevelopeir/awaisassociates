# Setting up the admin panel

You do this once. Until it's done, the website keeps showing the projects in
`src/data/projects.json` and `/admin` can't be used.

## 1. Create the database

1. Create a project at [supabase.com](https://supabase.com).
2. Open **SQL Editor**, paste in all of `setup.sql` and run it.
3. Do the same with `seed.sql`. It adds the 10 projects already on the website.

## 2. Create Awais's login

1. Go to **Authentication > Users > Add user**. Enter his email and a strong
   password, and tick **Auto Confirm User**.
2. In `make-admin.sql`, replace `REPLACE-WITH-AWAIS-EMAIL` with that email and
   run it in the SQL Editor. It should answer "Done". No rows means the email
   doesn't match the user.
3. In the **Authentication** sign-in settings, turn off new user sign-ups.

To change his password later, use the same **Users** page. The website has no
"forgot password" link.

## 3. Connect the website

Copy the project URL and the **publishable** key from the Supabase project
settings. Never use the secret or `service_role` key here.

- **On your computer:** copy `.env.example` to `.env.local`, fill in both
  values and restart `npm run dev`.
- **On Vercel:** add the same two names and values under **Settings >
  Environment Variables**, then deploy. They're read during the build, so
  redeploy whenever you change them.

## 4. Check it

Log in at `/admin`, add a test project with a photo, open it on the website,
then delete it.

## Good to know

- Changes made in the admin panel show on the website straight away. Changes
  made directly in Supabase can take an hour or more to appear.
- Supabase pauses free projects that aren't used for a while. If the admin
  panel stops working, check the Supabase dashboard first.
