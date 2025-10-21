# 🧪 Testing Guide - Event Booking System

## How to Test Registration Form

### Step 1: Start Both Servers

**Terminal 1 - Backend:**
```bash
cd backend
npm start
```

**Expected Output:**
```
Server running on port 5000
✅ Connected to MongoDB
✅ Sample events added to database
```

**Terminal 2 - Frontend:**
```bash
cd frontend
npm start
```

**Expected Output:**
```
Compiled successfully!
You can now view event-booking-frontend in the browser.
Local: http://localhost:3000
```

### Step 2: Open Browser

Navigate to: **http://localhost:3000**

### Step 3: Test Registration

1. **Click "Register Now"** on any event
2. **Fill ALL fields:**
   - Full Name: `John Doe`
   - Email: `john@example.com`
   - Institution: `ABC College of Engineering`
   - Department: `Computer Science`
   - Year: Select `3rd Year` from dropdown
   - Phone: `9876543210` (exactly 10 digits)

3. **Click "Confirm Registration"**

### Step 4: Check Console Logs

**Frontend Console (Browser F12):**
```
Sending booking data: {
  userName: "John Doe",
  userEmail: "john@example.com",
  institution: "ABC College of Engineering",
  department: "Computer Science",
  year: "3rd Year",
  phoneNumber: "9876543210"
}
Event ID: 67...
Booking successful: { message: "Successfully registered...", event: {...} }
```

**Backend Console (Terminal):**
```
Received booking request: {
  userName: 'John Doe',
  userEmail: 'john@example.com',
  institution: 'ABC College of Engineering',
  department: 'Computer Science',
  year: '3rd Year',
  phoneNumber: '9876543210'
}
✅ Registration successful for: John Doe
```

### Step 5: Verify Success

- ✅ Success message appears in modal
- ✅ Modal closes after 2 seconds
- ✅ Available seats decrease on event card
- ✅ "View Registrations" button appears

### Step 6: View Registration

1. **Click "View X Registrations"** on the event
2. **Verify all data shows:**
   - Name: John Doe
   - Email: john@example.com
   - Institution: ABC College of Engineering
   - Department: Computer Science
   - Year: 3rd Year
   - Phone: 9876543210
   - Registration date/time

### Step 7: View All Registrations

1. **Click "View All Registrations"** button (top of page)
2. **Verify:**
   - Statistics show 1 registration
   - Registration card displays all data
   - Search works
   - Filter works
   - Export CSV works

---

## Common Errors & Solutions

### Error: "All fields are required"

**Cause:** One or more fields are empty

**Solution:**
- Fill ALL 6 fields
- Don't leave any field blank
- Select a year from dropdown

**Check Backend Console:**
```
Validation failed - missing fields
```

### Error: "Please enter a valid email address"

**Cause:** Email format is incorrect

**Solution:**
- Use format: `name@domain.com`
- Include @ symbol
- Include domain extension (.com, .org, etc.)

### Error: "Please enter a valid 10-digit phone number"

**Cause:** Phone number is not exactly 10 digits

**Solution:**
- Enter exactly 10 digits
- No spaces, dashes, or special characters
- Example: `9876543210`

### Error: "You have already registered for this event"

**Cause:** Email already registered for this event

**Solution:**
- Use a different email address
- Or register for a different event

**Check Backend Console:**
```
User already booked: john@example.com
```

### Error: "Event is fully booked"

**Cause:** Event has reached capacity

**Solution:**
- Choose a different event
- Event capacity is full

**Check Backend Console:**
```
Event is fully booked
```

### Error: "Event not found"

**Cause:** Event ID is invalid or event was deleted

**Solution:**
- Refresh the page
- Try a different event

**Check Backend Console:**
```
Event not found: [event-id]
```

### Error: "Failed to book event"

**Cause:** Network error or backend not running

**Solution:**
1. Check backend is running on port 5000
2. Check MongoDB is connected
3. Check browser console for details
4. Check backend console for errors

---

## Validation Rules

### Email
- ✅ Must contain @
- ✅ Must have domain (.com, .org, etc.)
- ✅ Format: `user@domain.com`
- ❌ Invalid: `user@domain`, `user.com`, `@domain.com`

### Phone Number
- ✅ Exactly 10 digits
- ✅ Only numbers (0-9)
- ✅ Example: `9876543210`
- ❌ Invalid: `987654321` (9 digits), `98765432100` (11 digits)
- ❌ Invalid: `987-654-3210`, `+91 9876543210`

### All Fields
- ✅ All 6 fields are required
- ✅ No field can be empty
- ✅ Year must be selected from dropdown

---

## Database Verification

### Using MongoDB Compass

1. **Open MongoDB Compass**
2. **Connect to:** `mongodb+srv://event:root@cluster0.fztxyll.mongodb.net/`
3. **Navigate to:** `event-booking` database
4. **Click:** `events` collection
5. **Find your event** and expand `bookedUsers` array
6. **Verify data:**
```json
{
  "_id": "...",
  "name": "John Doe",
  "email": "john@example.com",
  "institution": "ABC College of Engineering",
  "department": "Computer Science",
  "year": "3rd Year",
  "phoneNumber": "9876543210",
  "bookedAt": "2025-10-13T06:57:00.000Z"
}
```

### Using MongoDB Shell

```bash
mongosh "mongodb+srv://event:root@cluster0.fztxyll.mongodb.net/"

use event-booking

# View all events with registrations
db.events.find({}, { title: 1, bookedUsers: 1 }).pretty()

# Count total registrations
db.events.aggregate([
  { $project: { count: { $size: "$bookedUsers" } } },
  { $group: { _id: null, total: { $sum: "$count" } } }
])

# Find specific user
db.events.find({ "bookedUsers.email": "john@example.com" })
```

---

## API Testing with cURL

### Register for Event

```bash
curl -X POST http://localhost:5000/api/events/[EVENT_ID]/book \
  -H "Content-Type: application/json" \
  -d '{
    "userName": "John Doe",
    "userEmail": "john@example.com",
    "institution": "ABC College",
    "department": "Computer Science",
    "year": "3rd Year",
    "phoneNumber": "9876543210"
  }'
```

### Get All Events

```bash
curl http://localhost:5000/api/events
```

### Get Event Registrations

```bash
curl http://localhost:5000/api/events/[EVENT_ID]/bookings
```

### Get All Registrations

```bash
curl http://localhost:5000/api/registrations
```

---

## Test Scenarios

### Scenario 1: Successful Registration
1. Fill all fields correctly
2. Submit form
3. ✅ Success message appears
4. ✅ Data saved to database
5. ✅ Available seats decrease

### Scenario 2: Missing Fields
1. Leave one field empty
2. Submit form
3. ❌ Error: "Please fill in all fields"
4. ❌ Form not submitted

### Scenario 3: Invalid Email
1. Enter email without @
2. Submit form
3. ❌ Error: "Please enter a valid email address"
4. ❌ Form not submitted

### Scenario 4: Invalid Phone
1. Enter 9 digits
2. Submit form
3. ❌ Error: "Please enter a valid 10-digit phone number"
4. ❌ Form not submitted

### Scenario 5: Duplicate Registration
1. Register with email
2. Try to register again with same email
3. ❌ Error: "You have already registered for this event"
4. ❌ Form not submitted

### Scenario 6: Full Event
1. Register until capacity reached
2. Try to register one more
3. ❌ Error: "Event is fully booked"
4. ❌ Form not submitted

---

## Performance Testing

### Load Test
1. Register 10 users quickly
2. Check all data saved correctly
3. Verify no duplicates
4. Check response times

### Concurrent Test
1. Open multiple browser tabs
2. Register simultaneously
3. Verify capacity enforcement
4. Check for race conditions

---

## Troubleshooting Checklist

### Backend Issues
- [ ] MongoDB is running
- [ ] Backend server is running on port 5000
- [ ] .env file exists with correct MongoDB URI
- [ ] No errors in backend console
- [ ] Can access http://localhost:5000/api/events

### Frontend Issues
- [ ] Frontend is running on port 3000
- [ ] No compilation errors
- [ ] Browser console shows no errors
- [ ] Can see events on home page
- [ ] Modal opens when clicking "Register Now"

### Database Issues
- [ ] MongoDB connection successful
- [ ] Database name is correct: `event-booking`
- [ ] Collection name is correct: `events`
- [ ] Events exist in database
- [ ] Can query database with Compass or shell

### Network Issues
- [ ] Backend and frontend on same network
- [ ] CORS enabled in backend
- [ ] No firewall blocking ports
- [ ] Can ping localhost

---

## Success Criteria

✅ **Registration Form:**
- All 6 fields accept input
- Validation works correctly
- Error messages are clear
- Success message appears

✅ **Data Storage:**
- Data saved to MongoDB
- All fields stored correctly
- Timestamps recorded
- Data persists after restart

✅ **UI Updates:**
- Available seats decrease
- "View Registrations" button appears
- Registration appears in list
- Statistics update

✅ **Console Logs:**
- Frontend logs show data being sent
- Backend logs show data received
- Success message in backend
- No error messages

---

## Quick Debug Commands

### Check if Backend is Running
```bash
curl http://localhost:5000/api/events
```

### Check if MongoDB is Connected
```bash
mongosh --eval "db.version()"
```

### View Backend Logs
Check the terminal where you ran `npm start` in backend folder

### View Frontend Logs
Press F12 in browser → Console tab

### Restart Everything
```bash
# Stop both servers (Ctrl+C)
# Then restart:
cd backend && npm start
cd frontend && npm start
```

---

## Expected Console Output

### Successful Registration

**Frontend Console:**
```
Sending booking data: {...}
Event ID: 67...
Booking successful: {...}
```

**Backend Console:**
```
Received booking request: {...}
✅ Registration successful for: John Doe
```

### Failed Registration

**Frontend Console:**
```
Sending booking data: {...}
Event ID: 67...
Booking error: { message: "All fields are required", ... }
```

**Backend Console:**
```
Received booking request: {...}
Validation failed - missing fields
```

---

## Summary

Your registration system is now fully functional with:
- ✅ Complete validation
- ✅ Clear error messages
- ✅ Console logging for debugging
- ✅ Data persistence in MongoDB
- ✅ Real-time UI updates

**Test it now and check the console logs to see everything working!**
