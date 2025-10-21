# 🔧 Fix Database Error - Quick Solution

## Problem

The database has old events with users missing the new required fields (institution, department, year, phoneNumber). This causes validation errors when trying to save new registrations.

**Error Message:**
```
Event validation failed: bookedUsers.0.phoneNumber is required, 
bookedUsers.0.year is required, bookedUsers.0.department is required, 
bookedUsers.0.institution is required
```

## Solution

Clear the database and let it reinitialize with the correct schema.

---

## Quick Fix (3 Steps)

### Step 1: Stop Backend Server
Press `Ctrl + C` in the backend terminal to stop the server.

### Step 2: Clear Database
```bash
cd backend
npm run clear-db
```

**Expected Output:**
```
Connecting to MongoDB...
✅ Connected to MongoDB
✅ Database cleared successfully

🎉 Database is now clean!
👉 Now restart your backend server with: npm start
```

### Step 3: Restart Backend
```bash
npm start
```

**Expected Output:**
```
Server running on port 5000
✅ Connected to MongoDB
✅ Sample events added to database
```

---

## Now Test Registration

1. Go to http://localhost:3000
2. Click "Register Now" on any event
3. Fill all 6 fields:
   - Name: `Test User`
   - Email: `test@example.com`
   - Institution: `Test College`
   - Department: `Computer Science`
   - Year: `3rd Year`
   - Phone: `9876543210`
4. Click "Confirm Registration"

**Expected Result:**
```
Backend Console:
Received booking request: {...}
✅ Registration successful for: Test User

Browser:
Success message appears
Modal closes
Available seats decrease
```

---

## Alternative: Manual Database Clear

If the script doesn't work, use MongoDB Compass:

### Using MongoDB Compass:
1. Open MongoDB Compass
2. Connect to your database
3. Navigate to `event-booking` database
4. Right-click on `events` collection
5. Click "Drop Collection"
6. Confirm
7. Restart backend server

### Using MongoDB Shell:
```bash
mongosh "mongodb+srv://event:root@cluster0.fztxyll.mongodb.net/"
use event-booking
db.events.drop()
exit
```

Then restart backend server.

---

## Why This Happened

1. **Old Schema**: Database had events with users that only had `name` and `email`
2. **New Schema**: We added 4 new required fields: `institution`, `department`, `year`, `phoneNumber`
3. **Conflict**: Mongoose validation failed because old users don't have the new required fields

## Prevention

After clearing the database:
- ✅ All new events will have the correct schema
- ✅ All new registrations will include all 6 fields
- ✅ No more validation errors
- ✅ Everything will work perfectly

---

## Summary

**Run these commands:**
```bash
cd backend
npm run clear-db
npm start
```

**Then test registration again!**

The database will be clean and all 20 events will be created with the new schema. All registrations will work perfectly! 🎉
