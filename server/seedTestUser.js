require('dotenv').config();
const connectDB = require('./config/db');
const User = require('./models/User');
const bcrypt = require('bcrypt');

async function seed() {
  try {
    await connectDB();

    const email = 'test@example.com';
    const existing = await User.findOne({ email });
    if (existing) {
      console.log('Test user already exists:', email);
      process.exit(0);
    }

    const hashedPassword = await bcrypt.hash('password', 10);

    const user = await User.create({
      name: 'Test User',
      email,
      password: hashedPassword,
      role: 'student',
    });

    console.log('Created test user:', user.email);
    process.exit(0);
  } catch (err) {
    console.error('Failed to create test user', err);
    process.exit(1);
  }
}

seed();
