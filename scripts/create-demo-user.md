# Create Demo User

This setup links a Supabase Auth user to the seeded RestoMind AI demo owner.

## Requirements

- Do not insert directly into `auth.users`.
- Do not modify `supabase/seed.sql`.
- Use Supabase Dashboard Authentication tools to create the Auth user.

## Steps

1. Open the Supabase Dashboard for the staging project.
2. Go to **Authentication** → **Users**.
3. Choose **Add User**.
4. Create the demo account:
   - Email: `demo@restomind.sa`
   - Password: `DemoPassword123!`
   - Email confirmed: enabled, if the dashboard offers this option
5. Copy the created user's `auth.users.id` UUID.
6. Open the SQL Editor and link the Auth user to the seeded app user:

```sql
update public.app_users
set auth_user_id = '<auth.users.id>'
where legacy_id = 'user_owner';
```

7. Verify the link:

```sql
select legacy_id, name, email, auth_user_id
from public.app_users
where legacy_id = 'user_owner';
```

The `auth_user_id` column should contain the Supabase Auth user UUID.

## Notes

- This links the seeded owner profile to the login account.
- RLS is not enabled in Pack 047.
- Existing app pages continue using server-side service-role reads until the RLS rollout.
