import { Model, DataTypes } from "sequelize";
import sequelize from "../config/db.config";

export class ProductRating extends Model {
  public id!: number;
  public userId!: number;
  public productId!: number;
  public rating!: number;
  public review?: string;
}

ProductRating.init(
  {
    id: {
      type: DataTypes.INTEGER,
      autoIncrement: true,
      primaryKey: true,
    },
    userId: {
      type: DataTypes.INTEGER,
      allowNull: false,
    },
    productId: {
      type: DataTypes.INTEGER,
      allowNull: false,
    },
    rating: {
      type: DataTypes.FLOAT,
      allowNull: false,
      validate: {
        min: { args: [0], msg: "rating can't be less than 0" },
        max: { args: [5], msg: "rating can't be more than 5" },
      },
    },
    review: {
      type: DataTypes.TEXT,
      allowNull: true,
    },
  },
  {
    sequelize,
    tableName: "product_ratings",
    timestamps: true,
    indexes: [
      {
        unique: true,
        fields: ["userId", "productId"], 
      },
    ],
  }
);
