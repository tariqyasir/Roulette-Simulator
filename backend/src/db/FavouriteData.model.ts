import { DataTypes } from "sequelize";
import sequelize from "../config/db";

const FavouriteDataSchema = sequelize.define("favouritedata_table", {
  userId: {
    type: DataTypes.STRING,
    allowNull: false
  },
  favouriteData: {
    type: DataTypes.JSON,
    allowNull: true,
  }
});



export default FavouriteDataSchema;
