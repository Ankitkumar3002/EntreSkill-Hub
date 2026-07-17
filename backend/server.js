require("dotenv").config();
const express = require("express");
const cors = require("cors");
const mongoose = require("mongoose");
const bcrypt = require("bcryptjs");
const jwt = require("jsonwebtoken");
const crypto = require("crypto");
const User = require("./models/User");
const Message = require("./models/Message");
const Feedback = require("./models/Feedback");
const Skill = require("./models/Skill");
const Idea = require("./models/Idea");
const auth = require("./middleware/auth");
const app = express();
const PORT = process.env.PORT || 4000;

// Connect to MongoDB
mongoose
  .connect(process.env.MONGODB_URI, { family: 4 })
  .then(() => console.log("Connected to MongoDB successfully!"))
  .catch((err) => console.error("Error connecting to MongoDB:", err));

app.use(cors());
app.use(express.json());

const ok = (res, data) => res.json(data);
const notFound = (res, msg = "Not found") => res.status(404).json({ error: msg });
const badRequest = (res, msg = "Bad request") => res.status(400).json({ error: msg });

function slugify(name) {
  return name.trim().toLowerCase().replace(/\s+/g, "_").replace(/[^a-z0-9_]/g, "");
}

/* ---------------------------- reference data ---------------------------- */
app.get("/api/skills", async (req, res) => {
  try {
    const skills = await Skill.find({});
    ok(res, skills);
  } catch (err) {
    res.status(500).json({ error: "Failed to fetch skills" });
  }
});

app.get("/api/ideas", async (req, res) => {
  try {
    const ideas = await Idea.find({});
    ok(res, ideas);
  } catch (err) {
    res.status(500).json({ error: "Failed to fetch ideas" });
  }
});

app.get("/api/ideas/:id", async (req, res) => {
  try {
    const idea = await Idea.findOne({ id: req.params.id });
    if (!idea) return notFound(res, "Idea not found");
    ok(res, idea);
  } catch (err) {
    res.status(500).json({ error: "Failed to fetch idea details" });
  }
});

/* ---------------------------------- auth --------------------------------- */
const generateToken = (user) => {
  return jwt.sign(
    { id: user._id, username: user.username, role: user.role },
    process.env.JWT_SECRET,
    { expiresIn: "7d" }
  );
};

app.post("/api/auth/register", async (req, res) => {
  const { name, email, phone, role, password } = req.body || {};
  if (!name || !name.trim()) return badRequest(res, "Name is required");
  if (!email || !email.trim()) return badRequest(res, "Email is required");
  if (!phone || !phone.trim()) return badRequest(res, "Phone number is required");
  if (!password || !password.trim()) return badRequest(res, "Password is required");
  if (!["learner", "mentor", "admin"].includes(role)) return badRequest(res, "Invalid role");

  const username = slugify(name);
  if (!username) return badRequest(res, "Invalid name");

  try {
    const existingUser = await User.findOne({
      $or: [{ username }, { email: email.trim() }, { phone: phone.trim() }]
    });

    if (existingUser) {
      return badRequest(res, "User with this name, email, or phone already exists. Please log in.");
    }

    const salt = await bcrypt.genSalt(10);
    const hashedPassword = await bcrypt.hash(password, salt);

    const user = new User({
      username,
      displayName: name.trim(),
      email: email.trim(),
      phone: phone.trim(),
      role,
      password: hashedPassword,
    });

    await user.save();
    
    const token = generateToken(user);
    const { password: _, ...userWithoutPassword } = user.toObject();
    
    res.json({ user: userWithoutPassword, token });
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: "Server error during registration" });
  }
});

app.post("/api/auth/login", async (req, res) => {
  const { name, email, phone, password } = req.body || {};
  
  if (!password || !password.trim()) {
    return res.status(401).json({ error: "Password is required" });
  }

  try {
    let query = {};
    if (email && email.trim()) query = { email: email.trim() };
    else if (phone && phone.trim()) query = { phone: phone.trim() };
    else if (name && name.trim()) query = { username: slugify(name) };
    else return res.status(401).json({ error: "Invalid credentials" });

    const user = await User.findOne(query);

    if (!user) {
      return res.status(401).json({ error: "Invalid credentials" });
    }
    
    const isMatch = await bcrypt.compare(password, user.password);
    if (!isMatch) {
      return res.status(401).json({ error: "Invalid credentials" });
    }

    const token = generateToken(user);
    const { password: _, ...userWithoutPassword } = user.toObject();
    
    res.json({ user: userWithoutPassword, token });
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: "Server error during login" });
  }
});

app.get("/api/auth/me", auth, async (req, res) => {
  try {
    const user = await User.findById(req.user.id).select("-password");
    if (!user) return notFound(res, "User not found");
    ok(res, user);
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: "Server error" });
  }
});

/* -------------------------------- profile -------------------------------- */
app.get("/api/profile/:username", async (req, res) => {
  const user = await User.findOne({ username: req.params.username });
  if (!user) return notFound(res, "User not found");
  ok(res, { skills: user.skills || [] });
});

app.put("/api/profile/:username", auth, async (req, res) => {
  const { username } = req.params;
  const user = await User.findOne({ username });
  if (!user) return notFound(res, "User not found");
  const { skills } = req.body || {};
  if (!Array.isArray(skills)) return badRequest(res, "skills must be an array");
  user.skills = skills;
  await user.save();
  ok(res, { skills: user.skills });
});

/* ------------------------------- bookmarks -------------------------------- */
app.get("/api/bookmarks/:username", async (req, res) => {
  const user = await User.findOne({ username: req.params.username });
  if (!user) return notFound(res, "User not found");
  ok(res, user.bookmarks || []);
});

app.post("/api/bookmarks/:username/toggle", auth, async (req, res) => {
  const { username } = req.params;
  const { ideaId } = req.body || {};
  const user = await User.findOne({ username });
  if (!user) return notFound(res, "User not found");
  if (!IDEAS.find((i) => i.id === ideaId)) return badRequest(res, "Unknown idea");
  const current = user.bookmarks || [];
  user.bookmarks = current.includes(ideaId) ? current.filter((x) => x !== ideaId) : [...current, ideaId];
  await user.save();
  ok(res, user.bookmarks);
});

/* -------------------------------- progress -------------------------------- */
app.get("/api/progress/:username", async (req, res) => {
  const user = await User.findOne({ username: req.params.username });
  if (!user) return notFound(res, "User not found");
  ok(res, user.progress || {});
});

app.post("/api/progress/:username/toggle", auth, async (req, res) => {
  const { username } = req.params;
  const { ideaId, stepKey } = req.body || {};
  const user = await User.findOne({ username });
  if (!user) return notFound(res, "User not found");
  if (!ideaId || !stepKey) return badRequest(res, "ideaId and stepKey are required");
  const userProgress = user.progress || {};
  const ideaProgress = { ...(userProgress[ideaId] || {}) };
  ideaProgress[stepKey] = !ideaProgress[stepKey];
  user.progress = { ...userProgress, [ideaId]: ideaProgress };
  user.markModified("progress");
  await user.save();
  ok(res, user.progress);
});

/* -------------------------------- mentors --------------------------------- */
app.get("/api/mentors", async (req, res) => {
  const users = await User.find({ role: "mentor" }).select("-password");
  const mentors = users.map((u) => {
    const obj = u.toObject();
    obj.profile = obj.mentorProfile || { expertise: [], bio: "", experience: "", resources: [], verified: false };
    delete obj.mentorProfile;
    return obj;
  });
  ok(res, mentors);
});

app.get("/api/mentorprofile/:username", async (req, res) => {
  const user = await User.findOne({ username: req.params.username, role: "mentor" });
  if (!user) return notFound(res, "Mentor not found");
  ok(res, user.mentorProfile || { expertise: [], bio: "", experience: "", resources: [], verified: false });
});

app.put("/api/mentorprofile/:username", auth, async (req, res) => {
  const { username } = req.params;
  const user = await User.findOne({ username });
  if (!user || user.role !== "mentor") return badRequest(res, "Not a mentor account");
  const { expertise = [], bio = "", experience = "", resources = [] } = req.body || {};
  user.mentorProfile = { 
    expertise, 
    bio, 
    experience, 
    resources, 
    verified: user.mentorProfile?.verified || false 
  };
  await user.save();
  ok(res, user.mentorProfile);
});

app.get("/api/mentees/:mentorUsername", auth, async (req, res) => {
  const mentorMessages = await Message.find({ mentorUsername: req.params.mentorUsername });
  const menteeUsernames = new Set();
  mentorMessages.forEach(msg => {
    if (msg.fromUsername) menteeUsernames.add(msg.fromUsername);
  });

  const mentees = [];
  for (const username of menteeUsernames) {
    const user = await User.findOne({ username });
    if (user) {
      mentees.push({
        username: user.username,
        displayName: user.displayName,
        progress: user.progress || {},
        bookmarks: user.bookmarks || []
      });
    }
  }
  
  ok(res, mentees);
});

/* -------------------------------- messages -------------------------------- */
app.get("/api/messages/:mentorUsername", async (req, res) => {
  const messages = await Message.find({ mentorUsername: req.params.mentorUsername }).sort({ date: 1 });
  ok(res, messages);
});

app.post("/api/messages/:mentorUsername", auth, async (req, res) => {
  const { mentorUsername } = req.params;
  const { from, text, ideaId } = req.body || {};
  const mentor = await User.findOne({ username: mentorUsername });
  if (!mentor || mentor.role !== "mentor") return badRequest(res, "Not a mentor account");
  
  if (!from || !text || !text.trim()) return badRequest(res, "from and text are required");
  
  const msg = new Message({
    mentorUsername,
    fromUsername: req.user.username,
    fromDisplayName: from,
    ideaId: ideaId || null,
    text: text.trim(),
  });
  
  await msg.save();
  ok(res, msg);
});

app.put("/api/messages/:mentorUsername/:messageId/reply", auth, async (req, res) => {
  const { messageId } = req.params;
  const { reply } = req.body || {};
  if (!reply || !reply.trim()) return badRequest(res, "reply is required");
  
  const msg = await Message.findById(messageId);
  if (!msg) return notFound(res, "Message not found");
  
  msg.reply = reply.trim();
  await msg.save();
  ok(res, msg);
});

/* ----------------------------- resources ---------------------------------- */
app.get("/api/resources", auth, async (req, res) => {
  const approvedResources = [];
  const mentors = await User.find({ role: "mentor" });
  mentors.forEach(m => {
    (m.mentorProfile?.resources || []).forEach(r => {
      if (r.approved) {
        approvedResources.push({
          id: r.id,
          title: r.title,
          url: r.url,
          type: r.type,
          mentorName: m.displayName,
          source: "Mentor Upload"
        });
      }
    });
  });
  ok(res, approvedResources);
});

/* ------------------------------- feedback --------------------------------- */
app.post("/api/feedback", auth, async (req, res) => {
  const { text } = req.body || {};
  if (!text || !text.trim()) return badRequest(res, "Feedback text is required");
  const fb = new Feedback({
    username: req.user.username,
    text: text.trim()
  });
  await fb.save();
  ok(res, fb);
});

/* --------------------------------- admin ---------------------------------- */
app.get("/api/admin/overview", async (req, res) => {
  const users = await User.find().select("-password");
  const mentors = users.filter((u) => u.role === "mentor").map((u) => {
    const obj = u.toObject();
    obj.profile = obj.mentorProfile;
    return obj;
  });

  let totalSteps = 0;
  const allProgress = {};
  const allBookmarks = {};
  
  users.forEach(u => {
    allProgress[u.username] = u.progress || {};
    allBookmarks[u.username] = u.bookmarks || [];
    
    if (u.progress) {
      Object.values(u.progress).forEach((stepMap) => {
        totalSteps += Object.values(stepMap || {}).filter(Boolean).length;
      });
    }
  });

  const messages = await Message.find();
  const totalMessages = messages.length;
  
  const msgMap = {};
  messages.forEach(m => {
    if (!msgMap[m.mentorUsername]) msgMap[m.mentorUsername] = [];
    msgMap[m.mentorUsername].push(m);
  });

  const ideaEngagement = IDEAS.map((idea) => {
    let starts = 0;
    users.forEach(u => {
      if (u.progress?.[idea.id] && Object.values(u.progress[idea.id]).some(Boolean)) starts++;
    });
    return { ideaId: idea.id, title: idea.title, starts };
  }).sort((a, b) => b.starts - a.starts);

  const pendingResources = [];
  mentors.forEach(m => {
    (m.profile?.resources || []).forEach(r => {
      if (!r.approved) {
        pendingResources.push({ ...r, mentorUsername: m.username, mentorName: m.displayName });
      }
    });
  });

  const feedback = await Feedback.find();

  ok(res, {
    users,
    mentors,
    stats: {
      totalUsers: users.length,
      totalMentors: mentors.length,
      totalStepsCompleted: totalSteps,
      totalMessages,
    },
    ideaEngagement,
    progress: allProgress,
    bookmarks: allBookmarks,
    messages: msgMap,
    feedback,
    pendingResources,
  });
});

app.post("/api/admin/mentors/:username/verify", auth, async (req, res) => {
  if (req.user.role !== "admin") return res.status(403).json({ error: "Admin only" });
  const { username } = req.params;
  const mentor = await User.findOne({ username, role: "mentor" });
  if (!mentor) return notFound(res, "Mentor not found");
  
  mentor.mentorProfile.verified = !mentor.mentorProfile.verified;
  await mentor.save();
  ok(res, { verified: mentor.mentorProfile.verified });
});

app.post("/api/admin/resources/:mentorUsername/:resourceId/approve", auth, async (req, res) => {
  if (req.user.role !== "admin") return res.status(403).json({ error: "Admin only" });
  const { mentorUsername, resourceId } = req.params;
  const { approved } = req.body || {};
  
  const mentor = await User.findOne({ username: mentorUsername, role: "mentor" });
  if (!mentor) return notFound(res, "Mentor not found");
  
  const resources = mentor.mentorProfile.resources || [];
  const idx = resources.findIndex(r => r.id === resourceId);
  
  if (idx === -1) return notFound(res, "Resource not found");
  
  if (approved) {
    resources[idx].approved = true;
  } else {
    resources.splice(idx, 1);
  }
  
  mentor.markModified("mentorProfile.resources");
  await mentor.save();
  ok(res, { success: true });
});

/* --------------------------------- health --------------------------------- */
app.get("/api/health", (req, res) => ok(res, { status: "ok", time: new Date().toISOString() }));

// Serve frontend static files for production deployment
const path = require("path");
app.use(express.static(path.join(__dirname, "../frontend/dist")));

// Catch-all route to serve the React app, while preserving API 404s
app.get("*", (req, res) => {
  if (req.path.startsWith("/api/")) {
    return notFound(res, "API Route not found");
  }
  res.sendFile(path.join(__dirname, "../frontend/dist/index.html"));
});

if (process.env.NODE_ENV !== "production") {
  app.listen(PORT, () => {
    console.log(`EntreSkill-Hub API listening on http://localhost:${PORT}`);
  });
}

module.exports = app;
