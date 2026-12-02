import "dotenv/config";
import crypto from "crypto";
import bcrypt from "bcryptjs";
import mongoose from "mongoose";
import { connectDatabase } from "./config/database.js";
import { Event } from "./models/event-model.js";
import { User } from "./models/user-model.js";
import { seedEvents } from "./data/seed-events.js";

try {
  await connectDatabase();
  await Event.deleteMany({});
  await User.deleteMany({});

  const randomPassword = crypto.randomBytes(16).toString("hex");
  const passwordHash = await bcrypt.hash(randomPassword, 10);

  const seedUser = await User.create({
    name: "Seed User",
    email: "seed@kampus.edu.tr",
    passwordHash,
  });

  const eventsWithOwner = seedEvents.map((event) => ({
    ...event,
    owner: seedUser._id,
  }));

  const created = await Event.insertMany(eventsWithOwner);
  console.log(`1 kullanıcı ve ${created.length} etkinlik eklendi`);
} catch (err) {
  console.error(`Seed hatası: ${err.message}`);
  process.exitCode = 1;
} finally {
  await mongoose.disconnect();
}