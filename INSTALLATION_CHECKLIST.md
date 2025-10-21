# ✅ Installation Checklist

Follow this checklist to get your Event Booking System running with MongoDB.

## Prerequisites

### 1. Node.js Installation
- [ ] Download Node.js from https://nodejs.org (v14 or higher)
- [ ] Install Node.js
- [ ] Verify installation: `node --version` and `npm --version`

### 2. MongoDB Installation

Choose ONE option:

#### Option A: Local MongoDB (Recommended for Development)
- [ ] Download MongoDB Community Server from https://www.mongodb.com/try/download/community
- [ ] Run installer (choose "Complete" installation)
- [ ] Install as Windows Service (recommended)
- [ ] Optionally install MongoDB Compass (GUI tool)
- [ ] Verify MongoDB is running: `net start MongoDB`
- [ ] Test connection: Open MongoDB Compass and connect to `mongodb://localhost:27017`

#### Option B: MongoDB Atlas (Cloud - Free Tier)
- [ ] Create account at https://www.mongodb.com/cloud/atlas
- [ ] Create a free cluster (M0 tier)
- [ ] Set up database user with password
- [ ] Add IP to whitelist (or allow all for development)
- [ ] Get connection string from "Connect" button
- [ ] Save connection string for later

## Backend Setup

- [ ] Open terminal/command prompt
- [ ] Navigate to project: `cd c:\Users\Dell\Desktop\wt\blog\backend`
- [ ] Create environment file: `copy .env.example .env`
- [ ] Edit `.env` file:
  - For local MongoDB: `MONGODB_URI=mongodb://localhost:27017/event-booking`
  - For Atlas: `MONGODB_URI=mongodb+srv://username:password@cluster.mongodb.net/event-booking`
- [ ] Install dependencies: `npm install`
- [ ] Start backend: `npm start`
- [ ] Verify you see:
  ```
  ✅ Connected to MongoDB
  ✅ Sample events added to database
  Server running on port 5000
  ```

## Frontend Setup

- [ ] Open NEW terminal/command prompt
- [ ] Navigate to frontend: `cd c:\Users\Dell\Desktop\wt\blog\frontend`
- [ ] Install dependencies: `npm install`
- [ ] Start frontend: `npm start`
- [ ] Browser should automatically open to http://localhost:3000
- [ ] Verify you see 4 event cards displayed

## Testing

- [ ] Click "Register Now" on any event
- [ ] Fill in name and email
- [ ] Submit registration
- [ ] See success message
- [ ] Verify available seats decreased
- [ ] Restart backend server
- [ ] Refresh frontend
- [ ] Verify booking is still there (data persisted!)

## Optional: MongoDB Compass

- [ ] Open MongoDB Compass
- [ ] Connect to `mongodb://localhost:27017` (or your Atlas connection string)
- [ ] Navigate to `event-booking` database
- [ ] Click on `events` collection
- [ ] View your events and bookings

## Troubleshooting

### Backend won't start
- [ ] Check MongoDB is running: `net start MongoDB`
- [ ] Verify `.env` file exists in backend folder
- [ ] Check connection string in `.env` is correct
- [ ] Look for error messages in terminal

### Frontend won't connect
- [ ] Ensure backend is running on port 5000
- [ ] Check browser console for errors (F12)
- [ ] Verify no firewall blocking localhost

### MongoDB connection fails
- [ ] For local: Ensure MongoDB service is running
- [ ] For Atlas: Check username/password in connection string
- [ ] For Atlas: Verify IP is whitelisted
- [ ] Check for typos in connection string

### Port already in use
- [ ] Backend: Change PORT in `.env` file
- [ ] Frontend: Kill process using port 3000
- [ ] MongoDB: Default is 27017, change if needed

## Quick Commands Reference

### Start MongoDB (Windows)
```bash
net start MongoDB
```

### Stop MongoDB (Windows)
```bash
net stop MongoDB
```

### Check MongoDB Status
```bash
mongosh --eval "db.version()"
```

### Backend Commands
```bash
cd backend
npm install          # Install dependencies
npm start           # Start server
npm run dev         # Start with auto-reload
```

### Frontend Commands
```bash
cd frontend
npm install          # Install dependencies
npm start           # Start React app
npm run build       # Build for production
```

## Success Criteria

✅ MongoDB is installed and running  
✅ Backend connects to MongoDB successfully  
✅ Sample events appear in database  
✅ Frontend displays 4 events  
✅ Can register for events  
✅ Bookings persist after server restart  
✅ No errors in console  

## Next Steps

Once everything is working:

1. **Explore the Code**
   - Check `backend/server.js` for API routes
   - Review `backend/models/Event.js` for database schema
   - Explore React components in `frontend/src/components/`

2. **Customize**
   - Add more events via MongoDB Compass or API
   - Modify styles in CSS files
   - Update event images and descriptions

3. **Learn More**
   - Read `README.md` for full documentation
   - Check `MONGODB_SETUP.md` for advanced MongoDB config
   - Review `MONGODB_INTEGRATION_SUMMARY.md` for technical details

4. **Deploy to Production**
   - Use MongoDB Atlas for cloud database
   - Deploy backend to Heroku, Railway, or similar
   - Deploy frontend to Vercel, Netlify, or similar

## Support

If you encounter issues:

1. Check the troubleshooting section above
2. Review error messages carefully
3. Consult the documentation files:
   - `README.md` - Main documentation
   - `MONGODB_SETUP.md` - MongoDB help
   - `QUICK_START.md` - Quick reference
   - `MONGODB_INTEGRATION_SUMMARY.md` - Technical details

## Congratulations! 🎉

If all checkboxes are ticked, your Event Booking System is ready to use!

---

**Project Location**: `c:\Users\Dell\Desktop\wt\blog`  
**Backend**: http://localhost:5000  
**Frontend**: http://localhost:3000  
**Database**: MongoDB (local or Atlas)
