import { Model,DataTypes } from "sequelize";
import sequelize from "../config/db.config";



export class users extends Model {
  public id!: number;
  public firstName!: string;
  public lastName!: string;
  public email!: string;
  public isVerfied!:boolean;
  public hashedPassword!: string;
  public adress!: string;
  public role!: string;
  public otpSaved!:number
  public otp!:number
  public otpTimer!:Date
}


users.init(
  {
    id: {
  type: DataTypes.INTEGER,
  allowNull: false,
  primaryKey: true,
  autoIncrement: true
},

    firstName: {
      type: DataTypes.STRING,
      allowNull: false,
      validate: {
        is: /^[a-zA-Z]*$/i,
      },
    },
    lastName: {
      type: DataTypes.STRING,
      allowNull: false,
      validate: {
        is: /^[a-zA-Z]*$/i,
      },
    },
    email: {
      type: DataTypes.STRING,
      allowNull: false,
      unique: true, 
      validate: {
        isEmail: true,
      },
    },
    isVerfied:{
      type:DataTypes.BOOLEAN,
      defaultValue:false
    },
    hashedPassword: {
      type: DataTypes.STRING,
      allowNull: false,
    },
    adress: {
      type: DataTypes.STRING,
      allowNull: true,
      validate: {
        is: /^[0-9a-zA-Z]{64}$/i,
      },
    },
    role: {
      type: DataTypes.ENUM,
      values: ["admin", "user", "superAdmin"],
      defaultValue: "user",
      allowNull: false,
    },
    otpsaved:{
      type:DataTypes.INTEGER
    },
    otp:{
      type:DataTypes.INTEGER
    },
    otpTimer:{
      type:DataTypes.DATE
    }
  },
  {
    sequelize,
    tableName: "users",
    timestamps: true,
  }
);