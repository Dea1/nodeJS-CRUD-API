import { DataTypes, Model } from "sequelize";
import { sequelize } from "../db";

export class Planet extends Model {
    public id!: number;
    public name!: string;
    public population!: string | null;
    public terrains!: string[] | null;
    public climates!: string[] | null;
    public readonly createdAt!: Date;
    public readonly updatedAt!: Date;
}

Planet.init({
    id: {
      type: DataTypes.INTEGER,
      autoIncrement: true,
      primaryKey: true,
    },
    name: {
      type: DataTypes.STRING(255),
      allowNull: false,
      unique: true,
    },
    population: {
      type: DataTypes.STRING,
      allowNull: true,
    },
    terrains: {
      type: DataTypes.JSONB,
      allowNull: true,
    },
    climates: {
      type: DataTypes.JSONB,
      allowNull: true,
    },
  },
  {
    sequelize,
    tableName: 'planets',
    timestamps: true,
  }
);