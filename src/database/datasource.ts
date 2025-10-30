import * as dotenv from 'dotenv';
import { DataSource, DataSourceOptions } from 'typeorm';
import { SeederOptions, runSeeders } from 'typeorm-extension';
import TestSeeder from './seeds/test.seeder';
dotenv.config();

const options: DataSourceOptions & SeederOptions = {
  type: 'mssql',
  host: process.env.DATABASE_HOST || '172.24.0.2',
  port: parseInt(process.env.DATABASE_PORT || '1433'),
  username: process.env.DATABASE_USERNAME || 'SA',
  password: process.env.DATABASE_PASSWORD || 'Bbone1010',
  database: process.env.DATABASE_NAME || 'bbone',
  synchronize: false,
  options: {
    encrypt: true,
    trustServerCertificate: true,
  },
  entities: ['src/modules/**/entities/*.entity{.ts,.js}'],
  logging: process.env.DB_LOG == 'true' ? true : false,
  migrations: ['src/database/migrations/*.ts'],
  seeds: [TestSeeder],
};

const datasource = new DataSource(options);
export default datasource;
