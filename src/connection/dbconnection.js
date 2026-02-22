import { sequelize } from "sequelize";
import { DB_NAME, DB_USER, DB_PASSWORD, DB_HOST, DB_DIALECT, DB_PORT } from "../../config/config.js";

const dbConnection = new sequelize(DB_NAME, DB_USER, DB_PASSWORD, {
  host: DB_HOST,
  dialect: DB_DIALECT,
  port: DB_PORT,
});

try {
  await dbConnection.authenticate();
  console.log("Conexion a la base de datos exitosa");
} catch (error) {
  console.log("Error de conexion a la base de datos:", error);
} 

export default { dbConnection };