import express from 'express';
import CoursesController from '../controllers/coursesController.mjs';

const coursesRouter = express.Router();
const coursesController = new CoursesController();

export function setCoursesRoutes(app) {
    coursesRouter.post('/', coursesController.createCourse.bind(coursesController));
    coursesRouter.get('/', coursesController.getCourses.bind(coursesController));
    coursesRouter.get('/:id', coursesController.getCourseById.bind(coursesController));
    coursesRouter.put('/:id', coursesController.updateCourse.bind(coursesController));
    coursesRouter.delete('/:id', coursesController.deleteCourse.bind(coursesController));

    app.use('/api/courses', coursesRouter);
}