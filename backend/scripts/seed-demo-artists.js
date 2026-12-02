import 'dotenv/config';
import mongoose from 'mongoose';
import bcrypt from 'bcryptjs';
import { User } from '../src/models/User.js';

// Presentation-only seed data. All names, biographies and reviews below are fictional.
// Stock photographs are representative cultural imagery, not portraits of these fictional artists.
const password = process.env.DEMO_ARTIST_PASSWORD || 'Demo@123';
if (password.length < 8) {
  console.error('DEMO_ARTIST_PASSWORD must contain at least 8 characters');
  process.exit(1);
}
if (!process.env.MONGODB_URI) {
  console.error('Set MONGODB_URI in backend/.env before running this script');
  process.exit(1);
}

const artists = [
  {
    name: 'Ananya Iyer',
    email: 'ananya.iyer.demo@example.com',
    state: 'Tamil Nadu',
    city: 'Chennai',
    artForm: 'Bharatanatyam',
    specialty: 'Temple festivals, weddings and cultural evenings',
    experience: '8 years',
    price: 18000,
    available: true,
    profileImage: 'https://images.unsplash.com/photo-1746983047239-cb817eba7d05?auto=format&fit=crop&w=1200&q=80',
    bio: 'Ananya Iyer is a Bharatanatyam performer based in Chennai. Her repertoire includes traditional margam presentations and shorter stage programmes for cultural festivals, weddings and institutional events.',
    story: 'A presentation-only profile created to demonstrate how classical performers can showcase their repertoire, experience and event pricing on IndiFolks.',
    awards: 'Fictional demo profile — no awards or credentials are being claimed.',
    reviews: [
      { name: 'Meera S.', rating: 5, comment: 'A graceful performance with excellent stage presence.', customer: new mongoose.Types.ObjectId('657000000000000000000001') },
      { name: 'Rohan K.', rating: 5, comment: 'Well prepared and very engaging for our cultural evening.', customer: new mongoose.Types.ObjectId('657000000000000000000002') },
      { name: 'Kavya R.', rating: 4, comment: 'A lovely classical presentation. The audience enjoyed it.', customer: new mongoose.Types.ObjectId('657000000000000000000003') }
    ]
  },
  {
    name: 'Arindam Roy',
    email: 'arindam.roy.demo@example.com',
    state: 'West Bengal',
    city: 'Santiniketan',
    artForm: 'Baul Music',
    specialty: 'Baul folk singing, acoustic sets and cultural gatherings',
    experience: '10 years',
    price: 12000,
    available: true,
    profileImage: 'https://images.unsplash.com/photo-1742483377692-a197c936e6db?auto=format&fit=crop&w=1200&q=80',
    bio: 'Arindam Roy is a folk musician from Santiniketan whose performances draw on the Baul tradition of Bengal. His sets are suited to cultural programmes, intimate gatherings and heritage events.',
    story: 'A presentation-only profile illustrating a regional folk musician listing. The photograph is representative of Baul music and is not a portrait of the fictional account holder.',
    awards: 'Fictional demo profile — no awards or credentials are being claimed.',
    reviews: [
      { name: 'Soham D.', rating: 5, comment: 'A warm, memorable folk music set. It suited the event perfectly.', customer: new mongoose.Types.ObjectId('657000000000000000000004') },
      { name: 'Ishita M.', rating: 5, comment: 'Beautiful vocals and a lovely connection with the audience.', customer: new mongoose.Types.ObjectId('657000000000000000000005') },
      { name: 'Aniket P.', rating: 4, comment: 'An enjoyable performance with an authentic regional feel.', customer: new mongoose.Types.ObjectId('657000000000000000000006') }
    ]
  },
  {
    name: 'Advaith Menon',
    email: 'advaith.menon.demo@example.com',
    state: 'Kerala',
    city: 'Kochi',
    artForm: 'Kathakali',
    specialty: 'Kathakali stage excerpts, heritage festivals and cultural showcases',
    experience: '12 years',
    price: 22000,
    available: true,
    profileImage: 'https://images.unsplash.com/photo-1783068235740-3b3b0facc9cb?auto=format&fit=crop&w=1200&q=80',
    bio: 'Advaith Menon is a Kathakali performer based in Kochi. His programme introduces audiences to the expressive gestures, character work, music and visual language of Kerala’s classical dance-drama.',
    story: 'A presentation-only profile created to demonstrate a traditional theatre and dance-drama listing on IndiFolks.',
    awards: 'Fictional demo profile — no awards or credentials are being claimed.',
    reviews: [
      { name: 'Lakshmi N.', rating: 5, comment: 'A striking performance and a wonderful introduction to Kathakali.', customer: new mongoose.Types.ObjectId('657000000000000000000007') },
      { name: 'Nikhil V.', rating: 5, comment: 'Excellent presentation. The traditional details were explained clearly.', customer: new mongoose.Types.ObjectId('657000000000000000000008') },
      { name: 'Devika T.', rating: 5, comment: 'A memorable cultural programme for our guests.', customer: new mongoose.Types.ObjectId('657000000000000000000009') }
    ]
  }
];

try {
  await mongoose.connect(process.env.MONGODB_URI);
  const passwordHash = await bcrypt.hash(password, 12);
  for (const artist of artists) {
    const { email, reviews, ...profile } = artist;
    await User.findOneAndUpdate(
      { email },
      {
        $set: {
          ...profile,
          email,
          passwordHash,
          role: 'artist',
          approvalStatus: 'approved',
          isApproved: true,
          reviews,
          gallery: [],
          pricing: { packages: [], addOns: [] }
        }
      },
      { upsert: true, new: true, runValidators: true, setDefaultsOnInsert: true }
    );
    console.log('Seeded presentation artist:', email);
  }
  console.log('Done. These are fictional presentation accounts, not real artists.');
} catch (error) {
  console.error('Demo artist seeding failed:', error.message);
  process.exitCode = 1;
} finally {
  await mongoose.disconnect();
}
