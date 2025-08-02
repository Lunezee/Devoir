export default class Student {
    constructor(id, name, email, enrolledCourses) {
        this.id = id;
        this.name = name;
        this.email = email;
        this.enrolledCourses = enrolledCourses || [];
    }

    static fromDatabaseRow(row) {
        return new Student(row.id, row.name, row.email, row.enrolled_courses);
    }

    static async getAll(db) {
        const rows = await db.all('SELECT * FROM students');
        return rows.map(Student.fromDatabaseRow);
    }

    static async getById(db, id) {
        const row = await db.get('SELECT * FROM students WHERE id = ?', id);
        return row ? Student.fromDatabaseRow(row) : null;
    }

    async save(db) {
        if (this.id) {
            await db.run('UPDATE students SET name = ?, email = ? WHERE id = ?', this.name, this.email, this.id);
        } else {
            const result = await db.run('INSERT INTO students (name, email) VALUES (?, ?)', this.name, this.email);
            this.id = result.lastID;
        }
    }

    static async delete(db, id) {
        await db.run('DELETE FROM students WHERE id = ?', id);
    }
}