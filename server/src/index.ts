import express, { Express, Request, Response, NextFunction } from 'express';
import cors from 'cors';
import dotenv from 'dotenv';
import { authRoutes } from './routes/auth.js';
import { productRoutes } from './routes/products.js';
import { supplierRoutes } from './routes/suppliers.js';
import { salesRoutes } from './routes/sales.js';
import { purchaseRoutes } from './routes/purchases.js';
import { userRoutes } from './routes/users.js';
import { dashboardRoutes } from './routes/dashboard.js';
import { errorHandler } from './middleware/errorHandler.js';
import { logger } from './utils/logger.js';
import { setupInitialSheets } from './config/googleSheets.js';
import { findUserByEmail, createUser } from './services/userService.js';

dotenv.config();

const app: Express = express();
const PORT = process.env.PORT || 5000;

// Middleware
app.use(cors({
  origin: process.env.CORS_ORIGIN || 'http://localhost:3000',
  credentials: true,
}));

app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// Request logging
app.use((req: Request, res: Response, next: NextFunction) => {
  logger.info(`${req.method} ${req.path}`);
  next();
});

// Health check
app.get('/health', (req: Request, res: Response) => {
  res.json({ status: 'OK', timestamp: new Date().toISOString() });
});

// API Routes
app.use('/api/auth', authRoutes);
app.use('/api/products', productRoutes);
app.use('/api/suppliers', supplierRoutes);
app.use('/api/sales', salesRoutes);
app.use('/api/purchases', purchaseRoutes);
app.use('/api/users', userRoutes);
app.use('/api/dashboard', dashboardRoutes);

// 404 Handler
app.use((req: Request, res: Response) => {
  res.status(404).json({ error: 'Route not found' });
});

// Error Handler
app.use(errorHandler);

async function ensureAdminUser(): Promise<void> {
  const adminEmail = process.env.ADMIN_EMAIL;
  const adminPassword = process.env.ADMIN_PASSWORD;

  if (!adminEmail || !adminPassword) {
    logger.info('ADMIN_EMAIL or ADMIN_PASSWORD not configured; skipping initial admin setup');
    return;
  }

  const existingUser = await findUserByEmail(adminEmail);
  if (existingUser) {
    logger.info(`Admin user already exists: ${adminEmail}`);
    return;
  }

  await createUser({
    fullName: 'Admin',
    email: adminEmail,
    passwordHash: adminPassword,
    role: 'admin',
  });

  logger.info(`Created initial admin user: ${adminEmail}`);
}

async function startServer(): Promise<void> {
  try {
    await setupInitialSheets();
    await ensureAdminUser();

    app.listen(PORT, () => {
      logger.info(`🚀 Server running on http://localhost:${PORT}`);
      logger.info(`Environment: ${process.env.NODE_ENV}`);
    });
  } catch (error) {
    logger.error('Startup error:', error);
    process.exit(1);
  }
}

startServer();

export default app;
