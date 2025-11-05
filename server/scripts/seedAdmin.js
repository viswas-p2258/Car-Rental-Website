const mongoose = require('mongoose');
const dotenv = require('dotenv');
const User = require('../models/User');

dotenv.config();

async function run() {
  const uri = process.env.MONGODB_URI || 'mongodb://127.0.0.1:27017/firecracker_db';
  await mongoose.connect(uri, { useNewUrlParser: true, useUnifiedTopology: true });
  try {
    const email = 'admin@drivenowrentals.com';
    const existing = await User.findOne({ email });
    if (existing) {
      console.log('Admin already exists:', email);
      return process.exit(0);
    }
    const admin = new User({
      name: 'Admin',
      email,
      password: 'Admin@123',
      isAdmin: true
    });
    await admin.save();
    console.log('Admin user created:', email, 'password: Admin@123');
  } catch (e) {
    console.error('Failed to seed admin:', e);
  } finally {
    await mongoose.disconnect();
    process.exit(0);
  }
}

run();



