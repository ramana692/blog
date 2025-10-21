# 🎉 Event Booking System

A full-stack event booking application built with React and Node.js/Express. Users can browse available events and register for them with a beautiful, modern UI.

## Features

- 📅 **Browse Events**: View all available events with details
- ✅ **Register for Events**: Book your spot with name and email
- 🎨 **Modern UI**: Beautiful gradient design with smooth animations
- 📱 **Responsive Design**: Works perfectly on all devices
- 🔄 **Real-time Updates**: Availability updates after each booking
- 🚫 **Capacity Management**: Prevents overbooking with seat tracking
- ⚡ **Fast & Lightweight**: Optimized performance

## Tech Stack

### Backend
- **Node.js** - Runtime environment
- **Express.js** - Web framework
- **MongoDB** - Database for persistent storage
- **Mongoose** - MongoDB object modeling
- **CORS** - Cross-origin resource sharing
- **dotenv** - Environment variable management

### Frontend
- **React** - UI library
- **Axios** - HTTP client
- **Lucide React** - Beautiful icons
- Modern CSS with gradients and animations

## Project Structure

```
blog/
├── backend/
│   ├── models/
│   │   └── Event.js       # MongoDB Event schema
│   ├── server.js          # Express server and API routes
│   ├── package.json       # Backend dependencies
│   ├── .env.example       # Environment variables template
│   └── .env               # Your environment variables (create this)
├── frontend/
│   ├── public/
│   │   └── index.html     # HTML template
│   ├── src/
│   │   ├── components/
│   │   │   ├── EventList.js       # Event list component
│   │   │   ├── EventList.css
│   │   │   ├── EventCard.js       # Individual event card
│   │   │   ├── EventCard.css
│   │   │   ├── BookingModal.js    # Booking form modal
│   │   │   └── BookingModal.css
│   │   ├── App.js         # Main app component
│   │   ├── App.css
│   │   ├── index.js       # React entry point
│   │   └── index.css      # Global styles
│   └── package.json       # Frontend dependencies
└── README.md
```

## Installation & Setup

### Prerequisites
- Node.js (v14 or higher)
- npm or yarn
- MongoDB (local installation or MongoDB Atlas account)

### MongoDB Setup

**IMPORTANT**: You need MongoDB running before starting the backend!

#### Option 1: Local MongoDB
1. Download and install MongoDB Community Server from https://www.mongodb.com/try/download/community
2. Start MongoDB service:
   ```bash
   net start MongoDB
   ```

#### Option 2: MongoDB Atlas (Cloud)
1. Create free account at https://www.mongodb.com/cloud/atlas
2. Create a cluster and get connection string
3. See `MONGODB_SETUP.md` for detailed instructions

### Backend Setup

1. Navigate to the backend directory:
```bash
cd backend
```

2. Create environment file:
```bash
copy .env.example .env
```

3. Edit `.env` file and set your MongoDB connection string:
```
MONGODB_URI=mongodb://localhost:27017/event-booking
```

4. Install dependencies:
```bash
npm install
```

5. Start the server:
```bash
npm start
```

The backend server will run on `http://localhost:5000`

For development with auto-restart:
```bash
npm run dev
```

### Frontend Setup

1. Open a new terminal and navigate to the frontend directory:
```bash
cd frontend
```

2. Install dependencies:
```bash
npm install
```

3. Start the React app:
```bash
npm start
```

The frontend will run on `http://localhost:3000` and automatically open in your browser.

## API Endpoints

### Get All Events
```
GET /api/events
```
Returns all events with availability information.

### Get Single Event
```
GET /api/events/:id
```
Returns details of a specific event.

### Book an Event
```
POST /api/events/:id/book
Body: {
  "userName": "John Doe",
  "userEmail": "john@example.com"
}
```
Registers a user for an event.

### Get Event Bookings
```
GET /api/events/:id/bookings
```
Returns all bookings for a specific event.

### Cancel Booking
```
DELETE /api/events/:id/book
Body: {
  "userEmail": "john@example.com"
}
```
Cancels a user's booking for an event.

## Usage

1. **Start both servers** (backend on port 5000, frontend on port 3000)
2. **Browse events** on the homepage
3. **Click "Register Now"** on any event card
4. **Fill in your details** (name and email)
5. **Submit** to complete your registration
6. **Success confirmation** will be displayed

## Features in Detail

### Event Management
- Events display with image, title, description, date, time, and location
- Real-time seat availability tracking
- Fully booked events are clearly marked and disabled

### Booking System
- Simple registration form with validation
- Duplicate booking prevention (same email)
- Capacity enforcement
- Success confirmation with visual feedback

### User Experience
- Smooth animations and transitions
- Responsive design for mobile and desktop
- Loading states and error handling
- Beautiful gradient color scheme

## Customization

### Adding More Events
Edit `backend/server.js` and add events to the `events` array:

```javascript
{
  id: 5,
  title: 'Your Event Title',
  description: 'Event description',
  date: '2025-12-15',
  time: '03:00 PM',
  location: 'Your Location',
  capacity: 100,
  image: 'https://your-image-url.com/image.jpg',
  bookedUsers: []
}
```

### Changing Colors
Modify the gradient colors in `frontend/src/index.css` and component CSS files.

### Database Integration
Replace the in-memory `events` array with a database (MongoDB, PostgreSQL, etc.) by:
1. Installing database driver
2. Creating database models
3. Updating API routes to use database queries

## Future Enhancements

- 🔐 User authentication and login
- 💾 Database integration (MongoDB/PostgreSQL)
- 📧 Email notifications for bookings
- 🔍 Search and filter events
- 📊 Admin dashboard for event management
- 💳 Payment integration
- 📅 Calendar view
- ⭐ Event ratings and reviews

## Troubleshooting

### Backend won't start
- Ensure port 5000 is not in use
- Check Node.js is installed: `node --version`

### Frontend won't connect to backend
- Verify backend is running on port 5000
- Check CORS is enabled in backend
- Ensure API_URL in `App.js` is correct

### Events not loading
- Open browser console for errors
- Verify backend is running
- Check network tab for failed requests

## License

This project is open source and available under the MIT License.

## Contributing

Feel free to fork this project and submit pull requests for any improvements!

---

Built with ❤️ using React and Node.js
