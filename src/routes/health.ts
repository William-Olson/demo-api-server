import express, { Router } from 'express';
import { Sequelize } from 'sequelize';
import { injectable } from 'tsyringe';

@injectable()
export class HealthRoutes {
  readonly router = Router();

  constructor(private readonly db: Sequelize) {
    this.router.get('/health', this.getHealth.bind(this));
  }

  async getHealth(_req: express.Request, res: express.Response): Promise<void> {
    try {
      await this.db.authenticate();
      res.json({ status: 'ok' });
    } catch (err) {
      console.error(err);
      res.status(503).json({ status: 'unhealthy' });
    }
  }
}
