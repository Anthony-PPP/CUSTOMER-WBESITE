import "dotenv/config";
import { createApp } from "./app.js";
import { createPool } from "./db.js";

const pool = createPool();

try {
  await pool.query("SELECT 1");
} catch (error) {
  await pool.end();
  console.error("Could not connect to MySQL. Check the MYSQL_* settings and ensure the database is running.", error.code || error.name);
  process.exitCode = 1;
}

if (process.exitCode !== 1) {
  const port = Number(process.env.API_PORT || 3001);
  if (!Number.isInteger(port) || port < 1 || port > 65535) {
    throw new Error("API_PORT must be a valid TCP port.");
  }

  const server = createApp({ pool }).listen(port, () => {
    console.log(`Submission API listening on port ${port}`);
  });

  const shutdown = () => {
    server.close(() => pool.end().then(() => process.exit(0)));
  };
  process.on("SIGINT", shutdown);
  process.on("SIGTERM", shutdown);
}
