-- Gives one login permission to manage the website.
-- First create the user: Authentication > Users > Add user (tick "Auto Confirm User").
-- Then replace the email below with that user's email and run this.
insert into public.admins (user_id)
select id from auth.users where email = 'fb445946@gmail.com'
on conflict do nothing
returning 'Done: this login can now manage the website' as result;
