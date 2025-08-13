import { Model, DataTypes } from "sequelize";
import sequelize from "../config/db.config";

export class Wishlist extends Model {
  public id!: number;
  public user_id!: number;
  public product_id!: number;
}

Wishlist.init(
  {
    id: {
      type: DataTypes.INTEGER,
      autoIncrement: true,
      primaryKey: true,
    },
    user_id: {
      type: DataTypes.INTEGER,
      allowNull: false,
    },
    product_id: {
      type: DataTypes.INTEGER,
      allowNull: false,
    },
  },
  {
    sequelize,
    tableName: "wishlist",
    timestamps: true,
  }
);
