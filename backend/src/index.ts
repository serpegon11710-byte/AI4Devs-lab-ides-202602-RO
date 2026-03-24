import cors from 'cors';
import express from 'express';
import dotenv from 'dotenv';
import { errorHandler } from './middleware/errorHandler';
import candidateRoutes from './routes/candidateRoutes';

dotenv.config();

export const app = express();
const port = 3010;

const frontendOrigin =
  process.env.FRONTEND_URL?.trim() || 'http://localhost:3000';

app.use(
  cors({
    origin: frontendOrigin,
    credentials: true,
    methods: ['GET', 'POST', 'PUT', 'PATCH', 'DELETE', 'OPTIONS'],
    allowedHeaders: ['Content-Type', 'Authorization'],
  }),
);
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
