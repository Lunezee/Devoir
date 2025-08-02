import sqlite3 from 'sqlite3';
import { open } from 'sqlite';

const DATABASE_FILE = './src/db/course_management.db';

const initializeDatabase = async () => {
  const db = await open({
    filename: DATABASE_FILE,
    driver: sqlite3.Database
  });

  await db.exec(`
    CREATE TABLE IF NOT EXISTS courses (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      title TEXT NOT NULL,
      description TEXT,
      created_at TEXT DEFAULT CURRENT_TIMESTAMP
    );
  `);

  await db.exec(`
    CREATE TABLE IF NOT EXISTS students (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      name TEXT NOT NULL,
      email TEXT NOT NULL UNIQUE,
      created_at TEXT DEFAULT CURRENT_TIMESTAMP
    );
  `);

  await db.exec(`
    CREATE TABLE IF NOT EXISTS subscriptions (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      student_id INTEGER,
      course_id INTEGER,
      created_at TEXT DEFAULT CURRENT_TIMESTAMP,
      FOREIGN KEY (student_id) REFERENCES students (id),
      FOREIGN KEY (course_id) REFERENCES courses (id)
    );
  `);

  return db;
};

const executeQuery = async (query, params = []) => {
  const db = await initializeDatabase();
  const result = await db.all(query, params);
  await db.close();
  return result;
};

export { initializeDatabase, executeQuery };