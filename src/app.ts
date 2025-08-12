import express from 'express';
import authRoutes from './routes/auth';
import userRoutes from './routes/user';
import fileRoutes from './routes/file';

const app = express();
app.use(express.json());

app.use('/api/auth', authRoutes);
app.use('/api/users', userRoutes);
app.use('/api/files', fileRoutes);

export default app;
