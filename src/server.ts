import 'reflect-metadata';
import express from 'express';
import { Sequelize } from 'sequelize';
import { container } from 'tsyringe';
import { SequelizeStorage, Umzug } from 'umzug';
import { Example } from './models/example';
import { HealthRoutes } from './routes/health';

class Server {
  private readonly app = express();
  private readonly db = new Sequelize({
    dialect: 'mysql',
    host: process.env.DB_HOST,
    database: process.env.MYSQL_DATABASE,
    username: process.env.MYSQL_USER,
    password: process.env.MYSQL_PASSWORD,
    logging: false,
  });

  async start() {
    Example.initialize(this.db);

    const migrator = new Umzug({
      migrations: { glob: ['migrations/*.js', { cwd: __dirname }] },
      context: this.db.getQueryInterface(),
      storage: new SequelizeStorage({ sequelize: this.db }),
      logger: console,
    });
    await migrator.up();

    container.registerInstance(Sequelize, this.db);
    this.app.use(container.resolve(HealthRoutes).router);

    this.app.listen(3000, (error) => {
      if (error) throw error;
      console.log('Listening on port 3000');
    });
  }
}

new Server().start().catch((error) => {
  console.error(error);
  process.exit(1);
});
