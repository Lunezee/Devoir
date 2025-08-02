import express from 'express';
import { setCoursesRoutes } from './routes/coursesRoutes.mjs';
import { setStudentsRoutes } from './routes/studentsRoutes.mjs';
import { setSubscriptionsRoutes } from './routes/subscriptionsRoutes.mjs';

const app = express();
const PORT = process.env.PORT || 3000;

app.use(express.json());

setCoursesRoutes(app);
setStudentsRoutes(app);
setSubscriptionsRoutes(app);

app.listen(PORT, () => {
  console.log(`Server is running on http://localhost:${PORT}`);
});