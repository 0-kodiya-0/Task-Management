import express from 'express';
import cors from 'cors';
import { envConfig, getPort, getFrontendUrl } from './config/env.config.ts';
import { initializeDB } from './config/database.config.ts';
import { configurePassport } from './config/passport.config.ts';
import authRoutes from './routes/authRoutes.ts';
import taskRoutes from './routes/taskRoutes.ts';
import {
  jwtErrorHandler,
  mongoErrorHandler,
  successHandler,
  errorHandler,
  notFoundHandler,
} from './utils/responseHandlers.ts';
import { processCleanup } from './utils/processCleanup.ts';
import { logger } from './utils/logger.ts';

// Initialize environment config
envConfig.initialize();

const app = express();
const PORT = getPort();

// Configure passport strategies
configurePassport();

// Middleware
app.use(
  cors({
    origin: getFrontendUrl(),
    credentials: true,
  })
);

app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// Health check
app.get('/api/health', (_req, res) => {
  res.json({
    status: 'OK',
    timestamp: new Date().toISOString(),
    auth: 'JWT-based',
  });
});

// Routes
app.use('/api/auth', authRoutes);
app.use('/api/tasks', taskRoutes);

// Apply error handlers in correct order
app.use(jwtErrorHandler);
app.use(mongoErrorHandler);
app.use(successHandler);
app.use(errorHandler);

// 404 handler
app.use('*', notFoundHandler);

// Start server
const startServer = async () => {
  try {
    await initializeDB();

    const server = app.listen(PORT, () => {
      logger.info(`Server running on port ${PORT}`);
      logger.info(`Health check: http://localhost:${PORT}/api/health`);
      logger.info('JWT authentication configured');
    });

    // Register server for cleanup
    processCleanup.registerServer('main-server', server);
  } catch (error) {
    logger.error('Failed to start server:', error);
    process.exit(1);
  }
};

startServer();
