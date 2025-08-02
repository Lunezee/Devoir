# Course Management API

## Description
A REST API for managing courses, students, and subscriptions. This API allows users to perform CRUD operations on courses, students, and subscriptions.

## Installation

1. Clone the repository:
   ```
   git clone <repository-url>
   ```

2. Navigate to the project directory:
   ```
   cd course-management-api
   ```

3. Install the dependencies:
   ```
   npm install
   ```

## Usage

To start the server in development mode, use:
```
npm run dev
```

To start the server in production mode, use:
```
npm start
```

## API Endpoints

### Courses
- **GET /courses**: Retrieve all courses.
- **GET /courses/:id**: Retrieve a course by ID.
- **POST /courses**: Create a new course.
- **PUT /courses/:id**: Update a course by ID.
- **DELETE /courses/:id**: Delete a course by ID.

### Students
- **GET /students**: Retrieve all students.
- **GET /students/:id**: Retrieve a student by ID.
- **POST /students**: Create a new student.
- **PUT /students/:id**: Update a student by ID.
- **DELETE /students/:id**: Delete a student by ID.

### Subscriptions
- **GET /subscriptions**: Retrieve all subscriptions.
- **GET /subscriptions/:id**: Retrieve a subscription by ID.
- **POST /subscriptions**: Create a new subscription.
- **PUT /subscriptions/:id**: Update a subscription by ID.
- **DELETE /subscriptions/:id**: Delete a subscription by ID.

## License
This project is licensed under the Apache-2.0 License.