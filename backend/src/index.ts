import express from 'express';
import cors from 'cors';
import { getPort, getFrontendUrl, getNodeEnv } from './config/env.config.ts';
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
import cookieParser from 'cookie-parser';
import expressWinston from 'express-winston';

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

app.use(cookieParser());
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

app.use(
  expressWinston.logger({
    winstonInstance: logger,
    meta: false,
    msg: 'HTTP {{req.method}} {{req.url}} {{res.statusCode}} {{res.responseTime}}ms',
    expressFormat: false,
    colorize: false,
    ignoreRoute: () => false,
  })
);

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

app.use(jwtErrorHandler);
app.use(mongoErrorHandler);
app.use(successHandler);
app.use(errorHandler);

// 404 handler
app.use(notFoundHandler);

// Start server
export const startServer = async (port?: number) => {
  if (!port) {
    port = PORT;
  }

  try {
    if (getNodeEnv() !== 'test') {
      await initializeDB();
    }

    const server = app.listen(port, () => {
      logger.info(`Server running on port ${port}`);
      logger.info(`Health check: http://localhost:${port}/api/health`);
      logger.info('JWT authentication configured');
    });

    // Register server for cleanup
    processCleanup.registerServer('main-server', server);

    return server;
  } catch (error) {
    logger.error('Failed to start server:', error);
    process.exit(1);
  }
};

if (getNodeEnv() !== 'test') {
  startServer();
}
