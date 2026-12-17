import { DataTypes } from "sequelize";
import sequelize from "../config/db";

const GameSchema = sequelize.define("game_table", {
  gameId: {
    type: DataTypes.UUID,
    allowNull: false,
    unique: true,
    primaryKey: true,
    defaultValue: DataTypes.UUIDV4
  },
  winNumber: {
    type: DataTypes.INTEGER,
  },
  luckyNumber: {
    type: DataTypes.JSON
  },
  isCurrent: {
    type: DataTypes.BOOLEAN,
    defaultValue: true
  },
  gameStatus: {
    type: DataTypes.STRING,
    defaultValue: "SOCKET_PLACE_YOUR_BETS"
  }
});



export default GameSchema;
