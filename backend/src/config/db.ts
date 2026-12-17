import { Sequelize } from "sequelize";
import config from "../config";

const sequelize = new Sequelize(config.postgreURL, {
  logging: false,
  dialectOptions: config.dbSsl ? { ssl: { require: true } } : {},
});

sequelize
  .authenticate()
  .then(() => {
    console.log("Connection has been established successfully.");
  })
  .catch((error) => {
    console.error("Unable to connect to the database: ", error);
  });

export default sequelize;
