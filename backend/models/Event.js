const mongoose = require('mongoose');

const bookedUserSchema = new mongoose.Schema({
  name: {
    type: String,
    required: true
  },
  email: {
    type: String,
    required: true
  },
  institution: {
    type: String,
    required: true
  },
  department: {
    type: String,
    required: true
  },
  year: {
    type: String,
    required: true
  },
  phoneNumber: {
    type: String,
    required: true
  },
  bookedAt: {
    type: Date,
    default: Date.now
  }
});

const eventSchema = new mongoose.Schema({
  title: {
    type: String,
    required: true
  },
  description: {
    type: String,
    required: true
  },
  date: {
    type: String,
    required: true
  },
  time: {
    type: String,
    required: true
  },
  location: {
    type: String,
    required: true
  },
  capacity: {
    type: Number,
    required: true
  },
  image: {
    type: String,
    required: true
  },
  bookedUsers: [bookedUserSchema]
}, {
  timestamps: true
});

// Virtual field for available seats
eventSchema.virtual('availableSeats').get(function() {
  return this.capacity - this.bookedUsers.length;
});

// Virtual field for fully booked status
eventSchema.virtual('isFullyBooked').get(function() {
  return this.bookedUsers.length >= this.capacity;
});

// Ensure virtuals are included in JSON
eventSchema.set('toJSON', { virtuals: true });
eventSchema.set('toObject', { virtuals: true });

module.exports = mongoose.model('Event', eventSchema);
