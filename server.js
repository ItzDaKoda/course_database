const express = require("express");
const sqlite3 = require("sqlite3").verbose();
const app = express();
const PORT = 3000;

// Middleware to parse JSON
app.use(express.json());

// Connect to SQLite Database
const db = new sqlite3.Database("./database/university.db", (err) => {
  if (err) {
    console.error("Error connecting to database:", err.message);
  } else {
    console.log("Connected to university.db");
  }
});

/* 
   GET /api/courses
   Return all courses
 */
app.get("/api/courses", (req, res) => {
  db.all("SELECT * FROM courses", [], (err, rows) => {
    if (err) {
      return res.status(500).json({ error: err.message });
    }
    res.json(rows);
  });
});

/*
   GET /api/courses/:id
   Return specific course by ID
*/
app.get("/api/courses/:id", (req, res) => {
  const id = req.params.id;

  db.get("SELECT * FROM courses WHERE id = ?", [id], (err, row) => {
    if (err) return res.status(500).json({ error: err.message });

    if (!row) return res.status(404).json({ error: "Course not found" });

    res.json(row);
  });
});

/* 
   POST /api/courses
   Add a new course
 */
app.post("/api/courses", (req, res) => {
  const { courseCode, title, credits, description, semester } = req.body;

  if (!courseCode || !title || !credits || !description || !semester) {
    return res.status(400).json({ error: "All fields are required." });
  }

  const sql = `
    INSERT INTO courses (courseCode, title, credits, description, semester)
    VALUES (?, ?, ?, ?, ?)
  `;

  db.run(sql, [courseCode, title, credits, description, semester], function (err) {
    if (err) return res.status(500).json({ error: err.message });

    res.json({
      message: "Course added successfully",
      newCourseId: this.lastID
    });
  });
});

/* 
   PUT /api/courses/:id
   Update an existing course
 */
app.put("/api/courses/:id", (req, res) => {
  const id = req.params.id;
  const { courseCode, title, credits, description, semester } = req.body;

  const sql = `
    UPDATE courses
    SET courseCode = ?, title = ?, credits = ?, description = ?, semester = ?
    WHERE id = ?
  `;

  db.run(
    sql,
    [courseCode, title, credits, description, semester, id],
    function (err) {
      if (err) return res.status(500).json({ error: err.message });

      if (this.changes === 0)
        return res.status(404).json({ error: "Course not found" });

      res.json({ message: "Course updated successfully" });
    }
  );
});

/* 
   DELETE /api/courses/:id
   Delete course by ID
 */
app.delete("/api/courses/:id", (req, res) => {
  const id = req.params.id;

  db.run("DELETE FROM courses WHERE id = ?", [id], function (err) {
    if (err) return res.status(500).json({ error: err.message });

    if (this.changes === 0)
      return res.status(404).json({ error: "Course not found" });

    res.json({ message: "Course deleted successfully" });
  });
});

/* 
   Start Server
 */
app.listen(PORT, () => {
  console.log(`Server running on http://localhost:${PORT}`);
});


