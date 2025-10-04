# Login Testing Guide

## Setup Test User

1. **Run the test user creation script:**
```bash
cd database
mysql -u root -p forenzy_db < create_test_user.sql
```

## Test Login Credentials

**Email:** test@forenzy.com  
**Password:** password123

## Test Steps

1. **Start Backend:**
```bash
cd backend
npm run dev
```

2. **Start Frontend:**
```bash
npm run dev
```

3. **Test Login:**
   - Go to http://localhost:5173
   - Should redirect to /login
   - Enter credentials above
   - Click eye icon to verify password visibility toggle
   - Submit form

## Expected Behavior

- ✅ **Single Eye Icon** - Only one eye icon per password field
- ✅ **Password Toggle** - Eye icon toggles password visibility
- ✅ **Login Success** - Redirects to dashboard on successful login
- ✅ **Session Active** - User stays logged in while browsing
- ✅ **Session Ends** - Logout when closing browser tab

## Troubleshooting

If login fails:
1. Check backend logs for errors
2. Verify database connection
3. Confirm test user exists:
```sql
SELECT * FROM users WHERE email = 'test@forenzy.com';
```

## Sample Users (Alternative)

If test user doesn't work, try existing sample users:
- john.doe@example.com / password123
- jane.smith@startup.com / password123
- mike@freelancer.com / password123