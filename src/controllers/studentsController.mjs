class StudentsController {
    constructor(studentModel) {
        this.studentModel = studentModel;
    }

    async createStudent(req, res) {
        try {
            const student = await this.studentModel.create(req.body);
            res.status(201).json(student);
        } catch (error) {
            res.status(500).json({ message: error.message });
        }
    }

    async getStudents(req, res) {
        try {
            const students = await this.studentModel.getAll();
            res.status(200).json(students);
        } catch (error) {
            res.status(500).json({ message: error.message });
        }
    }

    async getStudentById(req, res) {
        try {
            const student = await this.studentModel.getById(req.params.id);
            if (student) {
                res.status(200).json(student);
            } else {
                res.status(404).json({ message: 'Student not found' });
            }
        } catch (error) {
            res.status(500).json({ message: error.message });
        }
    }

    async updateStudent(req, res) {
        try {
            const updatedStudent = await this.studentModel.update(req.params.id, req.body);
            if (updatedStudent) {
                res.status(200).json(updatedStudent);
            } else {
                res.status(404).json({ message: 'Student not found' });
            }
        } catch (error) {
            res.status(500).json({ message: error.message });
        }
    }

    async deleteStudent(req, res) {
        try {
            const deleted = await this.studentModel.delete(req.params.id);
            if (deleted) {
                res.status(204).send();
            } else {
                res.status(404).json({ message: 'Student not found' });
            }
        } catch (error) {
            res.status(500).json({ message: error.message });
        }
    }
}

export default StudentsController;