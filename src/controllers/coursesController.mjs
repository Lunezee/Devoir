class CoursesController {
    constructor(courseModel) {
        this.courseModel = courseModel;
    }

    async createCourse(req, res) {
        try {
            const courseData = req.body;
            const newCourse = await this.courseModel.create(courseData);
            res.status(201).json(newCourse);
        } catch (error) {
            res.status(500).json({ message: 'Error creating course', error });
        }
    }

    async getCourses(req, res) {
        try {
            const courses = await this.courseModel.getAll();
            res.status(200).json(courses);
        } catch (error) {
            res.status(500).json({ message: 'Error retrieving courses', error });
        }
    }

    async getCourseById(req, res) {
        try {
            const courseId = req.params.id;
            const course = await this.courseModel.getById(courseId);
            if (course) {
                res.status(200).json(course);
            } else {
                res.status(404).json({ message: 'Course not found' });
            }
        } catch (error) {
            res.status(500).json({ message: 'Error retrieving course', error });
        }
    }

    async updateCourse(req, res) {
        try {
            const courseId = req.params.id;
            const updatedData = req.body;
            const updatedCourse = await this.courseModel.update(courseId, updatedData);
            if (updatedCourse) {
                res.status(200).json(updatedCourse);
            } else {
                res.status(404).json({ message: 'Course not found' });
            }
        } catch (error) {
            res.status(500).json({ message: 'Error updating course', error });
        }
    }

    async deleteCourse(req, res) {
        try {
            const courseId = req.params.id;
            const deleted = await this.courseModel.delete(courseId);
            if (deleted) {
                res.status(204).send();
            } else {
                res.status(404).json({ message: 'Course not found' });
            }
        } catch (error) {
            res.status(500).json({ message: 'Error deleting course', error });
        }
    }
}

export default CoursesController;