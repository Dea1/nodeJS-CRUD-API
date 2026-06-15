import express from 'express';
import bodyParser from 'body-parser';
import planetsRouter from './routes/planets';
import { sequelizeReady } from './db';


const app = express();

app.use(bodyParser.json());

app.get('/', async (_req, res) => {
  await sequelizeReady;
  res.status(200).send('<p style="color:white">API running. Use /api/planets</p>');
});

if (planetsRouter) {
  app.use('/api/planets', planetsRouter);
} else {
  console.error('planetsRouter is undefined — routes not mounted');
}

const port = Number(process.env.PORT) || 3000;

const server = app.listen(port, () => {
  console.log(`App listening on port ${port}`);
});

const shutdown = async () => {
  server.close();
};

process.once('SIGTERM', async function () {
  console.log('Stopping application');
  await shutdown();
  process.exit();
});
