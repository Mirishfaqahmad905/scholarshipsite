// Delete fake / expired / copyright-risk scholarships from MongoDB.
// Dry-run:  node backend/scripts/cleanupUnverifiedScholarships.js
// Apply:    node backend/scripts/cleanupUnverifiedScholarships.js --apply
import dotenv from 'dotenv';
import mongoose from 'mongoose';
import Scholarship from '../models/Scholarship.js';
import { isVerifiedReal, sanitizeScholarship } from '../utils/verifiedFilter.js';

dotenv.config();
const apply = process.argv.includes('--apply');
const uri = process.env.MONGODB_URI || process.env.MONGO_URI;
if (!uri) { console.error('Set MONGODB_URI before running.'); process.exit(1); }
await mongoose.connect(uri);
const all = await Scholarship.find({}).lean();
const remove = all.filter((s) => !isVerifiedReal(s));
const keep = all.filter(isVerifiedReal);
console.log(`Total ${all.length} | keep verified-real ${keep.length} | remove ${remove.length}`);
for (const s of remove) console.log('REMOVE', s._id, s.title, s.deadline, s.officialLink || s.applyLink || '');
if (apply) {
  const ids = remove.map((s) => s._id);
  if (ids.length) await Scholarship.deleteMany({ _id: { $in: ids } });
  for (const s of keep) {
    const clean = sanitizeScholarship(s);
    await Scholarship.updateOne({ _id: s._id }, { $set: { description: clean.description, image: clean.image ?? s.image } });
  }
  console.log(`Deleted ${ids.length} unverified/expired scholarships; sanitized ${keep.length} kept listings.`);
} else console.log('Dry-run only. Re-run with --apply to delete from MongoDB.');
await mongoose.disconnect();
