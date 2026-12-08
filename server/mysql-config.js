import "dotenv/config";

export function getMysqlConfig({ includeDatabase = true } = {}) {
  const required = ["MYSQL_HOST", "MYSQL_USER", "MYSQL_PASSWORD"];
  const missing = required.filter((key) => process.env[key] === undefined);
  if (missing.length) {
    throw new Error(`Missing MySQL environment variables: ${missing.join(", ")}`);
  }

  const port = Number(process.env.MYSQL_PORT || 3306);
  if (!Number.isInteger(port) || port < 1 || port > 65535) {
    throw new Error("MYSQL_PORT must be a valid TCP port.");
  }

  const config = {
    host: process.env.MYSQL_HOST,
    port,
    user: process.env.MYSQL_USER,
    password: process.env.MYSQL_PASSWORD,
    charset: "utf8mb4",
    ssl: process.env.MYSQL_SSL === "true" ? { rejectUnauthorized: true } : undefined,
  };

  if (includeDatabase) {
    const database = process.env.MYSQL_DATABASE || "gai_inventory";
    if (!/^[A-Za-z0-9_]+$/.test(database)) {
      throw new Error("MYSQL_DATABASE may contain only letters, numbers, and underscores.");
    }
    config.database = database;
  }

  return config;
}
