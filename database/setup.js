const sqlite3 = require("sqlite3").verbose();

// Create / open the database file
const db = new sqlite3.Database("./database/university.db");

db.serialize(() => {
  console.log("Creating courses table...");

  db.run(`
    CREATE TABLE IF NOT EXISTS courses (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      courseCode TEXT,
      title TEXT,
      credits INTEGER,
      description TEXT,
      semester TEXT
    )
  `);

  console.log("Database and table created successfully.");
});

// Close DB
db.close();
