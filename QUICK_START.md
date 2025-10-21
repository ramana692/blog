# 🚀 Quick Start Guide

## Prerequisites

⚠️ **IMPORTANT**: Install MongoDB before starting!

### Install MongoDB
- **Download**: https://www.mongodb.com/try/download/community
- **Install**: Run the installer (choose "Complete" installation)
- **Start Service**: MongoDB should auto-start, or run:
  ```bash
  net start MongoDB
  ```

**Alternative**: Use MongoDB Atlas (free cloud database) - see `MONGODB_SETUP.md`

## Option 1: Automated Start (Windows)

Simply double-click `start.bat` in the project root. This will:
1. Install dependencies for both backend and frontend
2. Start the backend server on port 5000
3. Start the frontend on port 3000
4. Open your browser automatically

⚠️ **Note**: Make sure MongoDB is running first!

## Option 2: Manual Start

### Terminal 1 - Backend
```bash
cd backend
copy .env.example .env
npm install
npm start
```

You should see:
```
✅ Connected to MongoDB
✅ Sample events added to database
Server running on port 5000
```

### Terminal 2 - Frontend
```bash
cd frontend
npm install
npm start
```

## What You'll See

1. **Backend Console**: Server running on http://localhost:5000
2. **Frontend Browser**: App opens at http://localhost:3000
3. **Event Cards**: 4 pre-loaded sample events
4. **Registration**: Click "Register Now" to book an event

## Test the Application

1. Click on any event's "Register Now" button
2. Fill in your name and email
3. Submit the form
4. See the success message
5. Notice the available seats decrease

## API Testing (Optional)

Use Postman or curl to test the API:

```bash
# Get all events
curl http://localhost:5000/api/events

# Book an event
curl -X POST http://localhost:5000/api/events/1/book \
  -H "Content-Type: application/json" \
  -d '{"userName":"John Doe","userEmail":"john@example.com"}'

# Get bookings
curl http://localhost:5000/api/events/1/bookings
```

## Troubleshooting

**MongoDB connection error?**
- Ensure MongoDB is installed and running
- Check if service is active: `net start MongoDB`
- Verify connection string in `.env` file
- See `MONGODB_SETUP.md` for detailed help

**Port already in use?**
- Backend: Change PORT in `.env` file
- Frontend: Set PORT environment variable
- MongoDB: Default port is 27017

**Dependencies not installing?**
- Delete `node_modules` folders
- Delete `package-lock.json` files
- Run `npm install` again

**CORS errors?**
- Ensure backend is running first
- Check backend console for errors
- Verify CORS is enabled in `server.js`

**"Sample events added" not showing?**
- Events already exist in database (this is normal)
- To reset: Delete the database and restart

## Next Steps

- Read the full `README.md` for detailed documentation
- Check `MONGODB_SETUP.md` for MongoDB configuration
- Customize events by adding to database
- Modify styles in CSS files
- Deploy to production with MongoDB Atlas

---

Enjoy building with the Event Booking System! 🎉
