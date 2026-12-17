import { DataTypes } from "sequelize";
import sequelize from "../config/db";

const BetDataSchema = sequelize.define("betdata_table", {
  betId: {
    type: DataTypes.UUID,
    allowNull: false,
    unique: true,
    primaryKey: true,
    defaultValue: DataTypes.UUIDV4
  },
  userId: {
    type: DataTypes.STRING,
    allowNull: false
  },
  gameId: {
    type: DataTypes.UUID,
    allowNull: false,
  },
  betData: {
    type: DataTypes.JSON,
    allowNull: false
  }
});



export default BetDataSchema;
