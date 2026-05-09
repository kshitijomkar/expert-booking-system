// Seed Script 
const mongoose = require('mongoose');
const dotenv = require('dotenv');
const Expert = require('./models/Expert');

dotenv.config();

const dummyExperts = [
  {
    name: 'Dr. Alice Smith',
    category: 'Health',
    experience: 10,
    rating: 4.8,
    availableSlots: {
      "2026-05-10": ["10:00 AM", "11:00 AM", "02:00 PM"],
      "2026-05-11": ["09:00 AM", "01:00 PM"]
    }
  },
  {
    name: 'John Doe',
    category: 'Career',
    experience: 5,
    rating: 4.5,
    availableSlots: {
      "2026-05-10": ["09:00 AM", "03:00 PM"],
    }
  },
  {
    name: 'Jane Techie',
    category: 'Technology',
    experience: 8,
    rating: 4.9,
    availableSlots: {
      "2026-05-10": ["11:00 AM", "04:00 PM"],
    }
  }
];

mongoose.connect(process.env.MONGO_URI)
  .then(async () => {
    console.log('DB Connected for Seeding...');
    await Expert.deleteMany({}); // Clears existing experts
    await Expert.insertMany(dummyExperts);
    console.log('Dummy Experts Imported Successfully!');
    process.exit();
  })
  .catch(err => {
    console.error(`Error: ${err.message}`);
    process.exit(1);
  });