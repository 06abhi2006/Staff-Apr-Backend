import express from 'express';
import cors from 'cors';
import helmet from 'helmet';
import morgan from 'morgan';
import dotenv from 'dotenv';

dotenv.config();

const app = express();

app.use(express.json());
app.use(express.urlencoded({ extended: true }));
app.use(cors());
app.use(helmet());
app.use(morgan('dev'));

import staffRoutes from './routes/staff.routes';
import visitRoutes from './routes/visit.routes';
import resourceRoutes from './routes/resource.routes';

app.use('/api/staff', staffRoutes);
app.use('/api/visit', visitRoutes);
app.use('/api/resource', resourceRoutes);

export default app;
