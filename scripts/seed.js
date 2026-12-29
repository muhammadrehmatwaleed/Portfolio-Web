import 'dotenv/config';
import mongoose from 'mongoose';
import User from '../api/models/User.js';
import Profile from '../api/models/Profile.js';
import Project from '../api/models/Project.js';
import Testimonial from '../api/models/Testimonial.js';
import { hashPassword } from '../api/lib/auth.js';
import { initialData } from '../api/seed.js';

const MONGODB_URI = process.env.MONGODB_URI;

if (!MONGODB_URI) {
  console.error('❌ Error: MONGODB_URI is not set in your .env file!');
  process.exit(1);
}

async function seed() {
  console.log('🔄 Connecting to MongoDB Atlas...');
  await mongoose.connect(MONGODB_URI);
  console.log('✅ Connected to MongoDB Atlas!');

  // 1. Admin User
  const adminEmail = initialData.admin.email.toLowerCase().trim();
  const existingUser = await User.findOne({ email: adminEmail });
  if (existingUser) {
    console.log(`ℹ️ Admin user (${adminEmail}) already exists.`);
  } else {
    const hashedPassword = await hashPassword(initialData.admin.password);
    await User.create({
      email: adminEmail,
      password: hashedPassword,
      role: 'admin',
    });
    console.log(`✅ Created Admin user: ${adminEmail}`);
  }

  // 2. Profile
  const existingProfile = await Profile.findOne();
  if (existingProfile) {
    await Profile.findByIdAndUpdate(existingProfile._id, { $set: initialData.profile }, { new: true });
    console.log('✅ Updated existing Profile data in MongoDB Atlas with latest MRW Works skills & roles.');
  } else {
    await Profile.create(initialData.profile);
    console.log('✅ Created initial Profile data for Muhammad Rehmat Waleed (MRW Works).');
  }

  // 3. Projects
  const projectCount = await Project.countDocuments();
  if (projectCount > 0) {
    console.log(`ℹ️ ${projectCount} Projects already exist.`);
  } else {
    await Project.insertMany(initialData.projects);
    console.log(`✅ Seeded ${initialData.projects.length} showcase projects.`);
  }

  // 4. Testimonials
  const testimonialCount = await Testimonial.countDocuments();
  if (testimonialCount > 0) {
    console.log(`ℹ️ ${testimonialCount} Testimonials already exist.`);
  } else {
    await Testimonial.insertMany(initialData.testimonials);
    console.log(`✅ Seeded ${initialData.testimonials.length} client testimonials.`);
  }

  console.log('\n🎉 MRW Works database initialization complete!');
  process.exit(0);
}

seed().catch((err) => {
  console.error('❌ Seeding failed:', err);
  process.exit(1);
});
