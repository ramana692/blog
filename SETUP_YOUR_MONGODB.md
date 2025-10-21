# 🗄️ Setup Your MongoDB Database

## Current Status

Your `.env.example` shows you have MongoDB Atlas credentials:
```
MONGODB_URI=mongodb+srv://EventManagment:root@cluster0.fztxyll.mongodb.net/
```

## Step-by-Step Setup

### Step 1: Create/Update .env File

In the `backend` folder, create a file named `.env` (if it doesn't exist) with this content:

```env
PORT=5000
NODE_ENV=development

# Your MongoDB Atlas Connection
MONGODB_URI=mongodb+srv://EventManagment:root@cluster0.fztxyll.mongodb.net/event-booking?retryWrites=true&w=majority&appName=Cluster0
```

**Important:** Make sure to add `/event-booking` after `.mongodb.net/` - this is your database name!

---

### Step 2: Verify MongoDB Atlas Access

1. **Go to:** https://cloud.mongodb.com/
2. **Login** with your credentials
3. **Select your cluster:** `Cluster0`
4. **Check Network Access:**
   - Click "Network Access" in left sidebar
   - Make sure your IP is whitelisted
   - Or add `0.0.0.0/0` to allow all IPs (for testing)

5. **Check Database User:**
   - Click "Database Access" in left sidebar
   - Verify user `EventManagment` exists with password `root`
   - Make sure it has "Read and write to any database" permissions

---

### Step 3: Clear Database and Initialize

```bash
cd backend
npm run clear-db
npm start
```

**Expected Output:**
```
Server running on port 5000
✅ Connected to MongoDB
✅ Sample events added to database
```

---

### Step 4: Verify Data in MongoDB Atlas

1. **Go to MongoDB Atlas:** https://cloud.mongodb.com/
2. **Click "Browse Collections"** on your cluster
3. **You should see:**
   - Database: `event-booking`
   - Collection: `events`
   - 20 documents (events)

---

## Alternative: Use Local MongoDB

If you want to use local MongoDB instead of Atlas:

### Step 1: Install MongoDB Locally

Download from: https://www.mongodb.com/try/download/community

### Step 2: Update .env File

```env
PORT=5000
NODE_ENV=development

# Local MongoDB Connection
MONGODB_URI=mongodb://localhost:27017/event-booking
```

### Step 3: Start MongoDB Service

```bash
net start MongoDB
```

### Step 4: Start Backend

```bash
cd backend
npm start
```

---

## Verify Connection

### Method 1: Check Backend Console

When you start the backend, you should see:
```
✅ Connected to MongoDB
✅ Sample events added to database
```

### Method 2: Check API Endpoint

Open in browser:
```
http://localhost:5000/api/events
```

You should see JSON data with 20 events.

### Method 3: Check MongoDB Compass

1. **Download MongoDB Compass:** https://www.mongodb.com/try/download/compass
2. **Connect using your connection string:**
   ```
   mongodb+srv://EventManagment:root@cluster0.fztxyll.mongodb.net/
   ```
3. **Navigate to:** `event-booking` → `events`
4. **You should see 20 documents**

---

## Troubleshooting

### Error: "MongoDB connection error"

**Cause:** Can't connect to MongoDB

**Solutions:**
1. Check internet connection (for Atlas)
2. Verify credentials are correct
3. Check IP is whitelisted in Atlas
4. Make sure `.env` file exists in backend folder

### Error: "No events available"

**Cause:** Database is empty or connection failed

**Solutions:**
1. Run `npm run clear-db` then `npm start`
2. Check backend console for "✅ Sample events added"
3. Verify API endpoint: http://localhost:5000/api/events

### Error: "Authentication failed"

**Cause:** Wrong username or password

**Solutions:**
1. Check MongoDB Atlas credentials
2. Update `.env` file with correct credentials
3. Reset password in MongoDB Atlas if needed

---

## Where Data is Stored

### MongoDB Atlas (Cloud)
- **Location:** Cloud servers (AWS/Azure/GCP)
- **Access:** From anywhere with internet
- **Persistence:** Always available
- **Free Tier:** 512 MB storage

### Local MongoDB
- **Location:** Your computer
- **Access:** Only from your computer
- **Persistence:** As long as MongoDB service is running
- **Storage:** Limited by your hard drive

---

## Current Setup

Based on your `.env.example`, you're using:
- **Service:** MongoDB Atlas (Cloud)
- **Cluster:** Cluster0
- **Username:** EventManagment
- **Password:** root
- **Database:** event-booking (will be created automatically)
- **Collection:** events (will be created automatically)

---

## Quick Commands

### Clear and Reinitialize Database
```bash
cd backend
npm run clear-db
npm start
```

### Check if Backend is Connected
```bash
# Look for this in backend console:
✅ Connected to MongoDB
✅ Sample events added to database
```

### View Data in Browser
```
http://localhost:5000/api/events
```

---

## Summary

1. **Create `.env` file** in backend folder with your MongoDB URI
2. **Make sure** database name is included: `/event-booking`
3. **Run** `npm run clear-db` to clear old data
4. **Run** `npm start` to start backend
5. **Verify** you see "✅ Sample events added to database"
6. **Check** MongoDB Atlas to see your data
7. **Refresh** frontend to see 20 events

**Your data will be stored in MongoDB Atlas cloud database and accessible from anywhere!** ☁️
