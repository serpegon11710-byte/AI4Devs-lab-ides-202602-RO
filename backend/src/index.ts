import express from 'express';
import dotenv from 'dotenv';
import { errorHandler } from './middleware/errorHandler';
import candidateRoutes from './routes/candidateRoutes';

dotenv.config();

export const app = express();
const port = 3010;

app.use(express.json());
app.use(candidateRoutes);

app.get('/', (req, res) => {
  res.send('Hello World!');
});

app.use(errorHandler);

if (process.env.NODE_ENV !== 'test') {
  app.listen(port, () => {
    console.log(`Server is running at http://localhost:${port}`);
  });
}
