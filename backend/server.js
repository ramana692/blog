require('dotenv').config();
const express = require('express');
const cors = require('cors');
const mongoose = require('mongoose');
const Event = require('./models/Event');

const app = express();

// Middleware
app.use(cors());
app.use(express.json());

// MongoDB Connection
const MONGODB_URI = process.env.MONGODB_URI || 'mongodb://localhost:27017/event-booking';

mongoose.connect(MONGODB_URI)
  .then(() => {
    console.log('✅ Connected to MongoDB');
    initializeEvents();
  })
  .catch((err) => {
    console.error('❌ MongoDB connection error:', err);
    console.log('⚠️  Make sure MongoDB is running on your system');
  });

// Initialize sample events if database is empty
async function initializeEvents() {
  try {
    const count = await Event.countDocuments();
    if (count === 0) {
      const sampleEvents = [
        {
          title: 'Cloud Computing & DevOps Summit',
          description: 'Master cloud infrastructure, containerization, and CI/CD pipelines',
          date: '2025-11-15',
          time: '09:00 AM',
          location: 'Tech Convention Center, Bangalore',
          capacity: 200,
          image: 'https://images.unsplash.com/photo-1451187580459-43490279c0fa?w=800',
          bookedUsers: []
        },
        {
          title: 'Full Stack Web Development Bootcamp',
          description: 'Intensive hands-on training in MERN stack development',
          date: '2025-11-18',
          time: '10:00 AM',
          location: 'Innovation Hub, Hyderabad',
          capacity: 150,
          image: 'https://images.unsplash.com/photo-1517245386807-bb43f82c33c4?w=800',
          bookedUsers: []
        },
        {
          title: 'AI & Deep Learning Workshop',
          description: 'Explore neural networks, TensorFlow, and PyTorch frameworks',
          date: '2025-11-20',
          time: '02:00 PM',
          location: 'AI Research Center, Mumbai',
          capacity: 120,
          image: 'https://images.unsplash.com/photo-1677442136019-21780ecad995?w=800',
          bookedUsers: []
        },
        {
          title: 'Cybersecurity & Ethical Hacking',
          description: 'Learn penetration testing, network security, and threat analysis',
          date: '2025-11-22',
          time: '09:30 AM',
          location: 'Security Institute, Delhi',
          capacity: 100,
          image: 'https://images.unsplash.com/photo-1550751827-4bd374c3f58b?w=800',
          bookedUsers: []
        },
        {
          title: 'Blockchain & Cryptocurrency Tech',
          description: 'Understanding blockchain architecture and smart contract development',
          date: '2025-11-25',
          time: '11:00 AM',
          location: 'Fintech Center, Pune',
          capacity: 80,
          image: 'https://images.unsplash.com/photo-1639762681485-074b7f938ba0?w=800',
          bookedUsers: []
        },
        {
          title: 'Data Science & Analytics Masterclass',
          description: 'Python, R, machine learning algorithms, and data visualization',
          date: '2025-11-27',
          time: '10:00 AM',
          location: 'Data Science Academy, Chennai',
          capacity: 180,
          image: 'https://images.unsplash.com/photo-1551288049-bebda4e38f71?w=800',
          bookedUsers: []
        },
        {
          title: 'Mobile App Development with Flutter',
          description: 'Build cross-platform mobile applications using Flutter framework',
          date: '2025-11-28',
          time: '01:00 PM',
          location: 'Mobile Dev Center, Kolkata',
          capacity: 90,
          image: 'https://images.unsplash.com/photo-1512941937669-90a1b58e7e9c?w=800',
          bookedUsers: []
        },
        {
          title: 'Internet of Things (IoT) Workshop',
          description: 'Hands-on with Arduino, Raspberry Pi, and IoT protocols',
          date: '2025-12-01',
          time: '09:00 AM',
          location: 'IoT Lab, Ahmedabad',
          capacity: 70,
          image: 'https://images.unsplash.com/photo-1558346490-a72e53ae2d4f?w=800',
          bookedUsers: []
        },
        {
          title: 'React & Modern Frontend Development',
          description: 'Advanced React patterns, hooks, state management, and Next.js',
          date: '2025-12-03',
          time: '10:30 AM',
          location: 'Web Dev Studio, Jaipur',
          capacity: 110,
          image: 'https://images.unsplash.com/photo-1633356122544-f134324a6cee?w=800',
          bookedUsers: []
        },
        {
          title: 'Python Programming & Automation',
          description: 'Master Python for automation, scripting, and backend development',
          date: '2025-12-05',
          time: '02:00 PM',
          location: 'Coding Bootcamp, Chandigarh',
          capacity: 130,
          image: 'https://images.unsplash.com/photo-1526379095098-d400fd0bf935?w=800',
          bookedUsers: []
        },
        {
          title: 'Game Development with Unity',
          description: 'Create 2D and 3D games using Unity engine and C# programming',
          date: '2025-12-07',
          time: '11:00 AM',
          location: 'Gaming Studio, Indore',
          capacity: 85,
          image: 'https://images.unsplash.com/photo-1511512578047-dfb367046420?w=800',
          bookedUsers: []
        },
        {
          title: 'Database Management & SQL Mastery',
          description: 'PostgreSQL, MongoDB, database design, and optimization techniques',
          date: '2025-12-09',
          time: '09:30 AM',
          location: 'Database Center, Lucknow',
          capacity: 95,
          image: 'https://images.unsplash.com/photo-1544383835-bda2bc66a55d?w=800',
          bookedUsers: []
        },
        {
          title: 'UI/UX Design for Developers',
          description: 'Figma, design principles, user research, and prototyping',
          date: '2025-12-11',
          time: '01:30 PM',
          location: 'Design Studio, Kochi',
          capacity: 75,
          image: 'https://images.unsplash.com/photo-1561070791-2526d30994b5?w=800',
          bookedUsers: []
        },
        {
          title: 'Kubernetes & Container Orchestration',
          description: 'Deploy and manage containerized applications at scale',
          date: '2025-12-13',
          time: '10:00 AM',
          location: 'Cloud Center, Gurgaon',
          capacity: 105,
          image: 'https://images.unsplash.com/photo-1667372393119-3d4c48d07fc9?w=800',
          bookedUsers: []
        },
        {
          title: 'Natural Language Processing (NLP)',
          description: 'Text processing, sentiment analysis, and language models',
          date: '2025-12-15',
          time: '02:30 PM',
          location: 'AI Lab, Noida',
          capacity: 90,
          image: 'https://images.unsplash.com/photo-1620712943543-bcc4688e7485?w=800',
          bookedUsers: []
        },
        {
          title: 'Microservices Architecture Workshop',
          description: 'Design and build scalable microservices-based applications',
          date: '2025-12-17',
          time: '09:00 AM',
          location: 'Enterprise Center, Surat',
          capacity: 100,
          image: 'https://images.unsplash.com/photo-1558494949-ef010cbdcc31?w=800',
          bookedUsers: []
        },
        {
          title: 'Augmented Reality (AR) Development',
          description: 'Build AR applications using ARCore, ARKit, and Unity',
          date: '2025-12-19',
          time: '11:30 AM',
          location: 'VR/AR Lab, Visakhapatnam',
          capacity: 65,
          image: 'https://images.unsplash.com/photo-1617802690658-1173a812650d?w=800',
          bookedUsers: []
        },
        {
          title: 'Software Testing & Quality Assurance',
          description: 'Automated testing, Selenium, Jest, and CI/CD integration',
          date: '2025-12-21',
          time: '10:00 AM',
          location: 'QA Center, Nagpur',
          capacity: 110,
          image: 'https://images.unsplash.com/photo-1516321318423-f06f85e504b3?w=800',
          bookedUsers: []
        },
        {
          title: 'GraphQL & Modern API Development',
          description: 'Build efficient APIs with GraphQL, Apollo, and REST alternatives',
          date: '2025-12-23',
          time: '01:00 PM',
          location: 'API Workshop, Bhopal',
          capacity: 80,
          image: 'https://images.unsplash.com/photo-1555949963-ff9fe0c870eb?w=800',
          bookedUsers: []
        },
        {
          title: 'Quantum Computing Fundamentals',
          description: 'Introduction to quantum algorithms and quantum programming',
          date: '2025-12-26',
          time: '03:00 PM',
          location: 'Research Institute, Mysore',
          capacity: 60,
          image: 'https://images.unsplash.com/photo-1635070041078-e363dbe005cb?w=800',
          bookedUsers: []
        }
      ];
      
      await Event.insertMany(sampleEvents);
      console.log('✅ Sample events added to database');
    }
  } catch (err) {
    console.error('Error initializing events:', err);
  }
}

// Routes

// Get all events
app.get('/api/events', async (req, res) => {
  try {
    const events = await Event.find();
    res.json(events);
  } catch (err) {
    res.status(500).json({ message: 'Error fetching events', error: err.message });
  }
});

// Get single event
app.get('/api/events/:id', async (req, res) => {
  try {
    const event = await Event.findById(req.params.id);
    if (!event) {
      return res.status(404).json({ message: 'Event not found' });
    }
    res.json(event);
  } catch (err) {
    res.status(500).json({ message: 'Error fetching event', error: err.message });
  }
});

// Book an event
app.post('/api/events/:id/book', async (req, res) => {
  try {
    console.log('Received booking request:', req.body);
    
    const { userName, userEmail, institution, department, year, phoneNumber } = req.body;
    
    // Validate all required fields
    if (!userName || !userEmail || !institution || !department || !year || !phoneNumber) {
      console.log('Validation failed - missing fields');
      return res.status(400).json({ 
        message: 'All fields are required',
        received: { userName, userEmail, institution, department, year, phoneNumber }
      });
    }

    const event = await Event.findById(req.params.id);
    
    if (!event) {
      console.log('Event not found:', req.params.id);
      return res.status(404).json({ message: 'Event not found' });
    }

    // Check if event is fully booked
    if (event.bookedUsers.length >= event.capacity) {
      console.log('Event is fully booked');
      return res.status(400).json({ message: 'Event is fully booked' });
    }

    // Check if user already booked
    const alreadyBooked = event.bookedUsers.some(user => user.email === userEmail);
    if (alreadyBooked) {
      console.log('User already booked:', userEmail);
      return res.status(400).json({ message: 'You have already registered for this event' });
    }

    // Add user to booked users
    event.bookedUsers.push({
      name: userName,
      email: userEmail,
      institution,
      department,
      year,
      phoneNumber
    });

    await event.save();
    
    console.log('✅ Registration successful for:', userName);

    res.json({ 
      message: 'Successfully registered for the event',
      event
    });
  } catch (err) {
    console.error('❌ Error booking event:', err);
    res.status(500).json({ message: 'Error booking event', error: err.message });
  }
});

// Get bookings for an event
app.get('/api/events/:id/bookings', async (req, res) => {
  try {
    const event = await Event.findById(req.params.id);
    
    if (!event) {
      return res.status(404).json({ message: 'Event not found' });
    }

    res.json({
      eventTitle: event.title,
      totalBookings: event.bookedUsers.length,
      capacity: event.capacity,
      bookings: event.bookedUsers
    });
  } catch (err) {
    res.status(500).json({ message: 'Error fetching bookings', error: err.message });
  }
});

// Get all registrations across all events
app.get('/api/registrations', async (req, res) => {
  try {
    const events = await Event.find({});
    
    // Collect all registrations with event details
    const allRegistrations = [];
    
    events.forEach(event => {
      event.bookedUsers.forEach(user => {
        allRegistrations.push({
          registrationId: user._id,
          userName: user.name,
          userEmail: user.email,
          institution: user.institution,
          department: user.department,
          year: user.year,
          phoneNumber: user.phoneNumber,
          bookedAt: user.bookedAt,
          eventId: event._id,
          eventTitle: event.title,
          eventDate: event.date,
          eventTime: event.time,
          eventLocation: event.location
        });
      });
    });

    // Sort by booking date (newest first)
    allRegistrations.sort((a, b) => new Date(b.bookedAt) - new Date(a.bookedAt));

    res.json({
      totalRegistrations: allRegistrations.length,
      totalEvents: events.length,
      registrations: allRegistrations
    });
  } catch (err) {
    res.status(500).json({ message: 'Error fetching registrations', error: err.message });
  }
});

// Cancel booking
app.delete('/api/events/:id/book', async (req, res) => {
  try {
    const { userEmail } = req.body;
    
    if (!userEmail) {
      return res.status(400).json({ message: 'Email is required' });
    }

    const event = await Event.findById(req.params.id);
    
    if (!event) {
      return res.status(404).json({ message: 'Event not found' });
    }

    const userIndex = event.bookedUsers.findIndex(user => user.email === userEmail);
    
    if (userIndex === -1) {
      return res.status(404).json({ message: 'Booking not found' });
    }

    event.bookedUsers.splice(userIndex, 1);
    await event.save();

    res.json({ 
      message: 'Booking cancelled successfully',
      event
    });
  } catch (err) {
    res.status(500).json({ message: 'Error cancelling booking', error: err.message });
  }
});

const PORT = process.env.PORT || 5000;

app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});
