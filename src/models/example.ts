import { CreationOptional, DataTypes, InferAttributes, InferCreationAttributes, Model, Sequelize } from 'sequelize';

export class Example extends Model<InferAttributes<Example>, InferCreationAttributes<Example>> {
  declare id: CreationOptional<number>;
  declare name: string;

  static initialize(sequelize: Sequelize) {
    Example.init(
      {
        id: { type: DataTypes.INTEGER, autoIncrement: true, primaryKey: true },
        name: { type: DataTypes.STRING, allowNull: false },
      },
      { sequelize, tableName: 'examples', timestamps: false },
    );
  }
}
