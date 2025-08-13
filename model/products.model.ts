import { Model, DataTypes} from "sequelize";
import sequelize from "../config/db.config";

export class prodects extends Model {
  public id!: number;
  public title!: string;
  public price!: string;
  public desc!: string;
  public img!: string;
  public akise!: number;
  public category!: string;
  public rating!: number;
  public color!: string;
  public seled!: number;
  public inStock!: boolean;
  public lost!: number;
  public size!: string;
  public createdBy!: number;
}

prodects.init(
  {
    id: {
      type: DataTypes.INTEGER,
      autoIncrement: true,
      primaryKey: true,
    },
    title: {
      type: DataTypes.STRING,
      allowNull: false,
      validate: {
        len: {
          args: [3, 255],
          msg:"title lenght"
        },
      },
    },
    price: {
      type: DataTypes.STRING,
      allowNull: false,
    },
    desc: {
      type: DataTypes.TEXT,
      allowNull: false,
      validate: {
        len: {
          args: [0, 2000],
          msg: "desk err",
        },
      },
    },
    img: {
      type: DataTypes.STRING,
      allowNull: true,
      validate: {
        isUrl: { msg: "something wrong in URL" },
      },
    },
    createdBy:{
        type:DataTypes.INTEGER
    },
    akise: {
      type: DataTypes.INTEGER,
      allowNull: true,
      validate: {
        min: { args: [0], msg: "akise less then 0" },
      },
    },
    category: {
      type: DataTypes.ENUM,
      values: ["techno", "dress", "kitchen"],
      allowNull:false
    },

    rating: {
      type: DataTypes.FLOAT,
      allowNull: true,
      validate: {
        min: { args: [0], msg: "rating cant be less then  0" },
        max: { args: [5], msg: "rating cant be more then5" },
      },
      defaultValue:0
    },
    color: {
      type: DataTypes.STRING,
      allowNull: true,
    },
    seled: {
      type: DataTypes.INTEGER,
      allowNull: true,
      validate: {
        min: { args: [0], msg: "product cant be less" },
      },
    },
    inStock: {
      type: DataTypes.BOOLEAN,
      allowNull: false,
      defaultValue: true,
    },
    lost: {
      type: DataTypes.INTEGER,
      allowNull: true,
      validate: {
        min: { args: [0], msg: "lost cant bee less 0" },
      },
    },
    size: {
      type: DataTypes.STRING,
      allowNull: true,
      validate: {
        isIn: {
          args: [["XS", "S", "M", "L", "XL", "XXL"]],
          msg: "size should be  XS, S, M, L, XL, XXL",
        },
      },
    },
  },
  {
    sequelize,
    tableName: "prodects",
    timestamps: true,
  }
);
