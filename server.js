const express = require("express");
const cors = require("cors");
const path = require("path");
require("dotenv").config();

const db = require("./db");
const app = express();
app.use(cors());
app.use(express.json());

//server frontend files
app.use(express.static(path.join(__dirname, "public")));

//rest route
app.get("/api", (req, res) => {
  res.json({ message: "Student API is working!" });
});

//get all students
app.get("/api/students", async (req, res) => {
  try {
    const [students] = await db.query(
      "SELECT * FROM students ORDER BY id DESC"
    );
    res.json(students);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

//add student
app.post("/api/students", async (req, res) => {
  try {
    const { name, email, age } = req.body;
    
    if (!name || !email || !age === "") {
      return res.status(400).json({message: "All fields are required"});
    }
    const [result] = await db.query(
      "INSERT INTO students (name, email, age) VALUES (?, ?, ?)",
      [name, email, Number(age)]    
    );
    res.status(201).json({
        message: "Student added successfully",
        id: result.insertId
  });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

//update student
app.put("/api/students/:id", async (req, res) => {
  try {
    const{ name, email, age } = req.body;
    const { id } = req.params;
    if (!name || !email || !age === "") {
      return res.status(400).json({ message: "All fields are required"  });
    }
    const [result] = await db.query(
      "UPDATE students SET name = ?, email = ?, age = ? WHERE id = ?",
      [name, email, Number(age), id]
    );
    if (result.affectedRows === 0) {
      return res.status(404).json({ message: "Student not found" });
    }
    res.json({ message: "Student updated successfully" });
    } catch (error) {
    res.status(500).json({ message: error.message });
    }
});

//delete student
app.delete("/api/students/:id", async (req, res) => {
  try {
    const { id } = req.params;
    const [result] = await db.query("DELETE FROM students WHERE id = ?", [id]);
    if (result.affectedRows === 0) {
      return res.status(404).json({ message: "Student not found" });
    }
    res.json({ message: "Student deleted successfully" });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

//start server
async function startServer() {
  try {
    await db.query("SELECT 1");
    const PORT = process.env.PORT || 3000;
    app.listen(PORT, () => {
      console.log(`Server is running at http://localhost:${PORT}`);
      console.log("Connected to the database successfully");
    });
  } catch (error) {
    console.log("Database connection error:", error.message);
  }
}

startServer();