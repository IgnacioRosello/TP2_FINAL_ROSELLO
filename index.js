import express from "express";
import routes from "./src/routes/routes.js";
import { SERVER_PORT } from "./config/config.js";
import dbconnection from "./src/connection/dbconnection.js";

const app = express();

app.use(express.json());

//app.get("/", (req, res) => res.send("Servidor OK"));

app.use(routes);

app.use((req, res) => res.status(404).json({ errorMsg: "Ruta no encontrada" }));

await dbconnection.sync({ force : true });

app.listen(SERVER_PORT, () => {
  console.log(`Servidor OK en puerto ${SERVER_PORT}`);
});

