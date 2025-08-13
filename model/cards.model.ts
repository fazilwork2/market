import { Model, DataTypes } from "sequelize";
import sequelize from "../config/db.config";

export class Cart extends Model {
  static map(arg0: (item: { product_id: any; }) => any) {
    throw new Error("Method not implemented.");
  }
  public id!: number;
  public user_id!: number;
  public product_id!: number;
  public quantity!: number;
}

Cart.init(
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
    quantity: {
      type: DataTypes.INTEGER,
      allowNull: false,
      defaultValue: 1,
      validate: {
        min: 1,
      },
    },
  },
  {
    sequelize,
    tableName: "cart",
    timestamps: false,
  }
);
