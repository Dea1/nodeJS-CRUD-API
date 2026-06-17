import { Sequelize } from "sequelize"
import 'dotenv/config';

export const sequelize = new Sequelize({
  dialect: 'postgres',
  database: process.env.DB_NAME || 'postgres',
  username: process.env.DB_USER || 'postgres',
  password: process.env.DB_PASSWORD || 'postgres',
  host: process.env.DB_HOST || '127.0.0.1',
  port: Number(process.env.DB_PORT) || 5432,
  logging: false,
});

export const sequelizeReady = sequelize.sync({ alter: true })