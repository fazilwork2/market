import { Model, Sequelize, DataTypes } from "sequelize";



const sequelize = new Sequelize({
  host: "localhost",
  port: 5432,
  username: "postgres",
  password: "ardaa4gg",
  database: "forexam",
  dialect: "postgres",
  logging: false,
});



sequelize
  .authenticate()
  .then(() => console.log("succes connect"))
  .catch((err) => console.error(err.message));

sequelize.sync({ force: false });


export default sequelize


