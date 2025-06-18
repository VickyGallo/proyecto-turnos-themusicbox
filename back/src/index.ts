import { PORT } from "./config/envs";
import server from "./server";
import "reflect-metadata";
import { AppDataSource } from "./config/data-source";
// import dotenv from 'dotenv';
// import { prototype } from "events";
// import { PORT } from "./config/envs";

// dotenv.config();

// const PORT = process.env.PORT || 3000;

AppDataSource.initialize().then(() => {
  console.info("DB Conection established")
  server.listen(PORT, () => {
  console.info(`Server listening on http://localhost:${PORT}`);
});
}).catch((error: unknown) => console.log(error));



