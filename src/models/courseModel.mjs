export default class Course {
    constructor(id, title, description, duration) {
        this.id = id;
        this.title = title;
        this.description = description;
        this.duration = duration;
    }

    static async getAllCourses(db) {
        const query = 'SELECT * FROM courses';
        const courses = await db.all(query);
        return courses.map(course => new Course(course.id, course.title, course.description, course.duration));
    }

    static async getCourseById(db, id) {
        const query = 'SELECT * FROM courses WHERE id = ?';
        const course = await db.get(query, id);
        return new Course(course.id, course.title, course.description, course.duration);
    }

    static async createCourse(db, course) {
        const query = 'INSERT INTO courses (title, description, duration) VALUES (?, ?, ?)';
        const result = await db.run(query, course.title, course.description, course.duration);
        return new Course(result.lastID, course.title, course.description, course.duration);
    }

    static async updateCourse(db, id, course) {
        const query = 'UPDATE courses SET title = ?, description = ?, duration = ? WHERE id = ?';
        await db.run(query, course.title, course.description, course.duration, id);
        return new Course(id, course.title, course.description, course.duration);
    }

    static async deleteCourse(db, id) {
        const query = 'DELETE FROM courses WHERE id = ?';
        await db.run(query, id);
        return id;
    }
}