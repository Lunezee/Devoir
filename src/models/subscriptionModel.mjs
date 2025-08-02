import sqlite3 from 'sqlite3';
import { open } from 'sqlite';

const dbPromise = open({
  filename: './src/db/database.sqlite',
  driver: sqlite3.Database
});

class Subscription {
  constructor(id, studentId, courseId, startDate, endDate) {
    this.id = id;
    this.studentId = studentId;
    this.courseId = courseId;
    this.startDate = startDate;
    this.endDate = endDate;
  }

  static async create(studentId, courseId, startDate, endDate) {
    const db = await dbPromise;
    const result = await db.run('INSERT INTO subscriptions (studentId, courseId, startDate, endDate) VALUES (?, ?, ?, ?)', [studentId, courseId, startDate, endDate]);
    return new Subscription(result.lastID, studentId, courseId, startDate, endDate);
  }

  static async getAll() {
    const db = await dbPromise;
    const subscriptions = await db.all('SELECT * FROM subscriptions');
    return subscriptions.map(sub => new Subscription(sub.id, sub.studentId, sub.courseId, sub.startDate, sub.endDate));
  }

  static async getById(id) {
    const db = await dbPromise;
    const sub = await db.get('SELECT * FROM subscriptions WHERE id = ?', [id]);
    return sub ? new Subscription(sub.id, sub.studentId, sub.courseId, sub.startDate, sub.endDate) : null;
  }

  static async update(id, studentId, courseId, startDate, endDate) {
    const db = await dbPromise;
    await db.run('UPDATE subscriptions SET studentId = ?, courseId = ?, startDate = ?, endDate = ? WHERE id = ?', [studentId, courseId, startDate, endDate, id]);
    return new Subscription(id, studentId, courseId, startDate, endDate);
  }

  static async delete(id) {
    const db = await dbPromise;
    await db.run('DELETE FROM subscriptions WHERE id = ?', [id]);
  }
}

export default Subscription;