require("dotenv").config({ path: __dirname + "/../.env" });
const mongoose = require("mongoose");
const Skill = require("../models/Skill");
const Idea = require("../models/Idea");
const { SKILL_TAGS, IDEAS } = require("../ideas");

async function migrate() {
  try {
    console.log("Connecting to MongoDB...");
    await mongoose.connect(process.env.MONGODB_URI);
    console.log("Connected to MongoDB successfully!");

    // Clear existing data to avoid duplicates
    console.log("Clearing old Skill and Idea collections...");
    await Skill.deleteMany({});
    await Idea.deleteMany({});

    console.log(`Inserting ${SKILL_TAGS.length} skills...`);
    await Skill.insertMany(SKILL_TAGS);

    console.log(`Inserting ${IDEAS.length} ideas...`);
    await Idea.insertMany(IDEAS);

    console.log("Migration completed successfully!");
  } catch (err) {
    console.error("Migration failed:", err);
  } finally {
    mongoose.disconnect();
    process.exit(0);
  }
}

migrate();
