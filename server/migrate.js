import "dotenv/config";
import { readdir, readFile } from "node:fs/promises";
import path from "node:path";
import { fileURLToPath } from "node:url";
import mysql from "mysql2/promise";
import { getMysqlConfig } from "./mysql-config.js";

async function migrate() {
  const database = process.env.MYSQL_DATABASE || "gai_inventory";
  if (!/^[A-Za-z0-9_]+$/.test(database)) {
    throw new Error("MYSQL_DATABASE may contain only letters, numbers, and underscores.");
  }

  const connection = await mysql.createConnection(getMysqlConfig({ includeDatabase: false }));
  try {
    await connection.query(`CREATE DATABASE IF NOT EXISTS \`${database}\` CHARACTER SET utf8mb4 COLLATE utf8mb4_0900_ai_ci`);
    await connection.changeUser({ database });
    await connection.query(`
      CREATE TABLE IF NOT EXISTS schema_migrations (
        migration_name VARCHAR(255) NOT NULL PRIMARY KEY,
        executed_at TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP
      ) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4
    `);

    const directory = path.join(path.dirname(fileURLToPath(import.meta.url)), "migrations");
    const files = (await readdir(directory)).filter((file) => file.endsWith(".sql")).sort();
    for (const file of files) {
      const [rows] = await connection.execute(
        "SELECT migration_name FROM schema_migrations WHERE migration_name = ?",
        [file],
      );
      if (rows.length) continue;

      const contents = await readFile(path.join(directory, file), "utf8");
      for (const statement of contents.split(";").map((part) => part.trim()).filter(Boolean)) {
        await connection.query(statement);
      }
      await connection.execute("INSERT INTO schema_migrations (migration_name) VALUES (?)", [file]);
      console.log(`Applied migration ${file}`);
    }
  } finally {
    await connection.end();
  }
}

migrate().catch((error) => {
  console.error("Database migration failed", error.code || error.message);
  process.exitCode = 1;
});
