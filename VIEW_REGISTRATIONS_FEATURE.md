# 👥 View Registrations Feature

## What's New

I've added a **"View Registrations"** button to each event card that allows you to see all registered users for that event!

## New Features

### 1. View Registrations Button
- Appears on event cards that have at least 1 registration
- Shows the count of registrations (e.g., "View 3 Registrations")
- Beautiful eye icon for easy identification

### 2. Registrations Modal
When you click "View Registrations", you'll see:
- **Event title** at the top
- **Statistics panel** showing:
  - Total registrations
  - Available seats
  - Total capacity
- **List of all registered users** with:
  - Registration number (#1, #2, etc.)
  - User's full name
  - User's email address
  - Registration date and time

## How to Use

1. **Start your application** (backend and frontend)
2. **Register for an event** using the "Register Now" button
3. **Look for the new button** - "View X Registrations" will appear below the Register button
4. **Click the button** to see all registered users
5. **Close the modal** by clicking the X or clicking outside

## Files Added/Modified

### New Files
- `frontend/src/components/BookingsModal.js` - Modal component to display registrations
- `frontend/src/components/BookingsModal.css` - Styling for the modal

### Modified Files
- `frontend/src/components/EventCard.js` - Added "View Registrations" button
- `frontend/src/components/EventCard.css` - Styled the new button
- `frontend/src/components/EventList.js` - Pass onViewBookings handler
- `frontend/src/App.js` - Added state and handlers for bookings modal

## Features

### Beautiful UI
- ✅ Gradient statistics panel
- ✅ Numbered registration cards
- ✅ Hover effects and animations
- ✅ Responsive design for mobile
- ✅ Clean, modern interface

### User Information Displayed
- 👤 Full name
- 📧 Email address
- 📅 Registration date and time
- 🔢 Registration number

### Smart Display
- Only shows button if there are registrations
- Shows "No registrations yet" if empty
- Loading state while fetching data
- Error handling for failed requests

## Example View

When you click "View Registrations", you'll see:

```
👥 Registered Users
Tech Conference 2025

┌─────────────────────────────────┐
│ Total Registrations: 3          │
│ Available Seats: 97             │
│ Capacity: 100                   │
└─────────────────────────────────┘

#1  👤 John Doe
    📧 john@example.com
    📅 10/13/2025, 11:30:45 AM

#2  👤 Jane Smith
    📧 jane@example.com
    📅 10/13/2025, 11:35:22 AM

#3  👤 Bob Johnson
    📧 bob@example.com
    📅 10/13/2025, 11:40:10 AM
```

## API Endpoint Used

The feature uses the existing API endpoint:
```
GET /api/events/:id/bookings
```

Returns:
```json
{
  "eventTitle": "Tech Conference 2025",
  "totalBookings": 3,
  "capacity": 100,
  "bookings": [
    {
      "_id": "...",
      "name": "John Doe",
      "email": "john@example.com",
      "bookedAt": "2025-10-13T06:00:45.000Z"
    }
  ]
}
```

## Testing

1. **Register multiple users** for the same event
2. **Click "View Registrations"** button
3. **Verify all users appear** in the list
4. **Check the statistics** are correct
5. **Test on mobile** - should be responsive

## Responsive Design

- **Desktop**: Full-width modal with all details
- **Tablet**: Adjusted spacing and layout
- **Mobile**: Stacked layout, optimized for small screens

## Next Steps

You can enhance this feature by adding:
- 🔍 Search/filter registered users
- 📥 Export registrations to CSV
- 📧 Email all registered users
- ❌ Admin ability to cancel bookings
- 📊 Charts/graphs of registration trends
- 🎫 Generate tickets for registered users

## Screenshots

The modal includes:
- Clean white background
- Purple gradient statistics panel
- Individual cards for each registration
- Smooth animations and transitions
- Professional, modern design

---

**Feature Status**: ✅ Complete and Ready to Use!

Just restart your frontend if it's already running, and the new feature will be available immediately.
