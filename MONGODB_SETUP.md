# 🍃 MongoDB Setup Guide

Your Event Booking System now uses **MongoDB** for persistent data storage! Follow this guide to set up MongoDB.

## Option 1: Local MongoDB Installation (Recommended for Development)

### Windows Installation

1. **Download MongoDB Community Server**
   - Visit: https://www.mongodb.com/try/download/community
   - Select: Windows, MSI package
   - Download and run the installer

2. **Install MongoDB**
   - Choose "Complete" installation
   - Install MongoDB as a Service (recommended)
   - Install MongoDB Compass (GUI tool) - optional but helpful

3. **Verify Installation**
   ```powershell
   mongod --version
   ```

4. **Start MongoDB Service** (if not auto-started)
   ```powershell
   net start MongoDB
   ```

### Alternative: MongoDB Compass

MongoDB Compass is a GUI tool that comes with MongoDB. It lets you:
- View your databases visually
- Browse collections and documents
- Run queries without command line

## Option 2: MongoDB Atlas (Cloud - Free Tier)

If you don't want to install MongoDB locally, use MongoDB Atlas (free cloud database):

1. **Create Account**
   - Visit: https://www.mongodb.com/cloud/atlas/register
   - Sign up for free

2. **Create Cluster**
   - Choose FREE tier (M0)
   - Select a cloud provider and region
   - Click "Create Cluster"

3. **Set Up Database Access**
   - Go to "Database Access"
   - Add a new database user
   - Choose password authentication
   - Save username and password

4. **Set Up Network Access**
   - Go to "Network Access"
   - Click "Add IP Address"
   - Choose "Allow Access from Anywhere" (for development)
   - Confirm

5. **Get Connection String**
   - Click "Connect" on your cluster
   - Choose "Connect your application"
   - Copy the connection string
   - Replace `<password>` with your database user password

6. **Update Backend Configuration**
   - Create `.env` file in `backend/` folder
   - Add your connection string:
   ```
   MONGODB_URI=mongodb+srv://username:password@cluster.mongodb.net/event-booking?retryWrites=true&w=majority
   ```

## Setting Up Your Backend

1. **Create .env file**
   ```bash
   cd backend
   copy .env.example .env
   ```

2. **Edit .env file**
   - For local MongoDB:
   ```
   MONGODB_URI=mongodb://localhost:27017/event-booking
   ```
   
   - For MongoDB Atlas:
   ```
   MONGODB_URI=mongodb+srv://your-username:your-password@cluster.mongodb.net/event-booking
   ```

3. **Install Dependencies**
   ```bash
   npm install
   ```

4. **Start the Server**
   ```bash
   npm start
   ```

## Verify MongoDB Connection

When you start the backend, you should see:
```
✅ Connected to MongoDB
✅ Sample events added to database
Server running on port 5000
```

## Using MongoDB Compass (Optional)

1. Open MongoDB Compass
2. Connect to: `mongodb://localhost:27017`
3. You'll see the `event-booking` database
4. Click on `events` collection to view your events

## Database Structure

### Events Collection
```javascript
{
  _id: ObjectId,
  title: String,
  description: String,
  date: String,
  time: String,
  location: String,
  capacity: Number,
  image: String,
  bookedUsers: [
    {
      name: String,
      email: String,
      bookedAt: Date
    }
  ],
  createdAt: Date,
  updatedAt: Date
}
```

## Common Issues & Solutions

### Issue: "MongoServerError: connect ECONNREFUSED"
**Solution**: MongoDB service is not running
```powershell
net start MongoDB
```

### Issue: "Authentication failed"
**Solution**: Check your username and password in the connection string

### Issue: "Network timeout"
**Solution**: 
- Check your internet connection (for Atlas)
- Verify IP whitelist in Atlas
- Check firewall settings

### Issue: Port 27017 already in use
**Solution**: Another MongoDB instance is running
```powershell
net stop MongoDB
net start MongoDB
```

## Data Persistence

✅ **With MongoDB**: All events and bookings persist across server restarts

❌ **Before (in-memory)**: Data was lost on every restart

## Useful MongoDB Commands

### View all databases
```javascript
show dbs
```

### Use event-booking database
```javascript
use event-booking
```

### View all events
```javascript
db.events.find().pretty()
```

### Count total events
```javascript
db.events.countDocuments()
```

### Delete all events (careful!)
```javascript
db.events.deleteMany({})
```

### Add a new event manually
```javascript
db.events.insertOne({
  title: "New Event",
  description: "Event description",
  date: "2025-12-15",
  time: "03:00 PM",
  location: "Your Location",
  capacity: 100,
  image: "https://example.com/image.jpg",
  bookedUsers: []
})
```

## Next Steps

- ✅ MongoDB is now integrated
- ✅ Data persists across restarts
- ✅ Sample events auto-populate on first run
- 🚀 Ready to deploy to production!

## Production Deployment

For production, consider:
- Use MongoDB Atlas for reliability
- Enable authentication
- Set up backups
- Use environment variables for sensitive data
- Implement connection pooling
- Add database indexes for performance

---

Need help? Check the main README.md or MongoDB documentation at https://docs.mongodb.com
