import express from 'express';
import StudentsController from '../controllers/studentsController.mjs';

const setStudentsRoutes = (app) => {
    const router = express.Router();
    const studentsController = new StudentsController();

    router.post('/', studentsController.createStudent.bind(studentsController));
    router.get('/', studentsController.getStudents.bind(studentsController));
    router.get('/:id', studentsController.getStudentById.bind(studentsController));
    router.put('/:id', studentsController.updateStudent.bind(studentsController));
    router.delete('/:id', studentsController.deleteStudent.bind(studentsController));

    app.use('/api/students', router);
};

export default setStudentsRoutes;