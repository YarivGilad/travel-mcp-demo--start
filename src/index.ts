import express from 'express';
import cors from 'cors';
import { z } from 'zod';

import { errorHandler } from './middleware/errors.middleware.js';

const PORT = Number(process.env.PORT) || 3000;
const app = express();

// middleware
app.use(cors());
app.use(express.json());

const HealthResponseSchema = z.object({ status: z.literal('ok') });

type HealthResponse = z.infer<typeof HealthResponseSchema>;

app.get('/health', (_req, res) => {
  const payload: HealthResponse = { status: 'ok' };
  res.json(payload);
});

// error handler
app.use(errorHandler);

app.listen(PORT, () => {
  console.log(`Server listening on http://localhost:${PORT}`);
});
