# 🔍 Debug Mode Enabled - Registration Form

## What I Fixed

I've added **comprehensive console logging** to both frontend and backend to help you see exactly what's happening when you submit the registration form.

## Console Logs Added

### Frontend (Browser Console - F12)
When you submit the form, you'll see:
```javascript
Sending booking data: {
  userName: "John Doe",
  userEmail: "john@example.com",
  institution: "ABC College",
  department: "Computer Science",
  year: "3rd Year",
  phoneNumber: "9876543210"
}
Event ID: 67abc123...
```

**If successful:**
```javascript
Booking successful: { message: "Successfully registered...", event: {...} }
```

**If error:**
```javascript
Booking error: { message: "Error description", ... }
```

### Backend (Terminal Console)
When request is received, you'll see:
```
Received booking request: {
  userName: 'John Doe',
  userEmail: 'john@example.com',
  institution: 'ABC College',
  department: 'Computer Science',
  year: '3rd Year',
  phoneNumber: '9876543210'
}
```

**If successful:**
```
✅ Registration successful for: John Doe
```

**If validation fails:**
```
Validation failed - missing fields
```

**If already booked:**
```
User already booked: john@example.com
```

**If event full:**
```
Event is fully booked
```

**If event not found:**
```
Event not found: [event-id]
```

**If error:**
```
❌ Error booking event: [error details]
```

## How to Test

### Step 1: Restart Backend
```bash
cd backend
npm start
```

You should see:
```
Server running on port 5000
✅ Connected to MongoDB
✅ Sample events added to database
```

### Step 2: Restart Frontend
```bash
cd frontend
npm start
```

### Step 3: Open Browser Console
1. Open http://localhost:3000
2. Press **F12** to open Developer Tools
3. Click **Console** tab
4. Keep it open

### Step 4: Test Registration
1. Click "Register Now" on any event
2. Fill all 6 fields:
   - Name: `Test User`
   - Email: `test@example.com`
   - Institution: `Test College`
   - Department: `Computer Science`
   - Year: `3rd Year`
   - Phone: `9876543210`
3. Click "Confirm Registration"

### Step 5: Watch the Logs

**In Browser Console (F12):**
- You'll see the data being sent
- You'll see the response
- You'll see any errors

**In Backend Terminal:**
- You'll see the data received
- You'll see validation results
- You'll see success or error messages

## What to Look For

### ✅ Successful Registration

**Browser shows:**
```
Sending booking data: {...}
Booking successful: {...}
```

**Terminal shows:**
```
Received booking request: {...}
✅ Registration successful for: Test User
```

**UI shows:**
- Success message in modal
- Modal closes after 2 seconds
- Available seats decrease
- "View Registrations" button appears

### ❌ If There's an Error

**Browser shows:**
```
Booking error: { message: "Error description" }
```

**Terminal shows:**
```
Validation failed - missing fields
OR
User already booked: test@example.com
OR
Event is fully booked
OR
❌ Error booking event: [details]
```

**UI shows:**
- Red error message in form
- Form stays open
- No changes to event card

## Common Issues & What You'll See

### Issue 1: Missing Fields

**Browser Console:**
```
Booking error: { message: "All fields are required", received: {...} }
```

**Terminal Console:**
```
Validation failed - missing fields
```

**Solution:** Fill all 6 fields

### Issue 2: Invalid Email

**Browser Console:**
```
(Error shown before sending - client-side validation)
```

**UI:**
```
Please enter a valid email address
```

**Solution:** Use format `name@domain.com`

### Issue 3: Invalid Phone

**Browser Console:**
```
(Error shown before sending - client-side validation)
```

**UI:**
```
Please enter a valid 10-digit phone number
```

**Solution:** Enter exactly 10 digits

### Issue 4: Already Registered

**Browser Console:**
```
Booking error: { message: "You have already registered for this event" }
```

**Terminal Console:**
```
User already booked: test@example.com
```

**Solution:** Use different email or different event

### Issue 5: Backend Not Running

**Browser Console:**
```
Booking error: Network Error
```

**Solution:** Start backend with `npm start`

### Issue 6: MongoDB Not Connected

**Terminal Console:**
```
⚠️ MongoDB connection error
⚠️ Make sure MongoDB is running on your system
```

**Solution:** 
- Check .env file has correct MongoDB URI
- Verify MongoDB Atlas connection
- Check internet connection

## Debugging Steps

1. **Open Browser Console** (F12)
2. **Keep Terminal visible** (backend console)
3. **Submit registration form**
4. **Check BOTH consoles** for messages
5. **Read error messages carefully**
6. **Fix the issue**
7. **Try again**

## Files Modified

### Backend: `server.js`
- Added `console.log('Received booking request:', req.body)`
- Added `console.log('Validation failed - missing fields')`
- Added `console.log('✅ Registration successful for:', userName)`
- Added `console.error('❌ Error booking event:', err)`
- Added detailed error responses

### Frontend: `BookingModal.js`
- Added `console.log('Sending booking data:', formData)`
- Added `console.log('Event ID:', event._id)`
- Added `console.log('Booking successful:', response.data)`
- Added `console.error('Booking error:', err.response?.data || err.message)`

## Benefits

✅ **See exactly what data is being sent**
✅ **See exactly what backend receives**
✅ **See validation results**
✅ **See error details**
✅ **Debug issues quickly**
✅ **Understand the flow**

## Next Steps

1. **Restart both servers** to apply changes
2. **Open browser console** (F12)
3. **Try registering** for an event
4. **Watch the logs** in both browser and terminal
5. **See everything working** or identify the exact error

---

## Summary

I've added comprehensive logging to help you debug the registration form. Now you can:
- See exactly what's being sent
- See exactly what's received
- See validation results
- See success or error messages
- Debug any issues quickly

**Restart your servers and test it now!** 🚀
