const path = require("path");
const express = require("express");
const mongoose = require("mongoose");
const cors = require("cors");
const dotenv = require("dotenv");

const Project = require("./models/Project");
const seedProjects = require("./data/seedProjects");

dotenv.config();

const app = express();
const PORT = process.env.PORT || 5000;
const MONGODB_URI =
  process.env.MONGODB_URI || "mongodb://127.0.0.1:27017/portfolio_db";
const DB_CONNECT_TIMEOUT_MS = 5000;

let dbConnected = false;
let inMemoryProjects = [...seedProjects];

app.use(cors());
app.use(express.json());
app.use(express.static(path.join(__dirname, "..", "public")));

app.get("/api/health", (req, res) => {
  res.json({
    ok: true,
    message: "Portfolio API running",
    database: dbConnected ? "connected" : "fallback-memory-mode",
  });
});

app.get("/api/projects", async (req, res) => {
  if (!dbConnected) {
    return res.json(inMemoryProjects);
  }

  try {
    const projects = await Project.find().sort({ featured: -1, createdAt: -1 });
    res.json(projects);
  } catch (error) {
    res.status(500).json({ message: "Failed to fetch projects" });
  }
});

app.post("/api/projects", async (req, res) => {
  if (!dbConnected) {
    const newProject = {
      ...req.body,
      _id: `memory-${Date.now()}`,
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString(),
    };
    inMemoryProjects = [newProject, ...inMemoryProjects];
    return res.status(201).json(newProject);
  }

  try {
    const newProject = await Project.create(req.body);
    res.status(201).json(newProject);
  } catch (error) {
    res.status(400).json({ message: "Failed to create project" });
  }
});

app.use((req, res) => {
  res.sendFile(path.join(__dirname, "..", "public", "index.html"));
});

async function connectAndStart() {
  try {
    await mongoose.connect(MONGODB_URI, {
      serverSelectionTimeoutMS: DB_CONNECT_TIMEOUT_MS,
    });
    dbConnected = true;
    const projectCount = await Project.countDocuments();

    if (projectCount === 0) {
      await Project.insertMany(seedProjects);
      console.log("Seeded initial project data.");
    }

    console.log("MongoDB connected.");
  } catch (error) {
    console.warn(
      "MongoDB unavailable. Running in memory fallback mode:",
      error.message
    );
  }

  app.listen(PORT, () => {
    console.log(`Server running on http://localhost:${PORT}`);
  });
}

connectAndStart();
