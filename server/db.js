import mysql from "mysql2/promise";
import { getMysqlConfig } from "./mysql-config.js";

export function createPool() {
  return mysql.createPool({
    ...getMysqlConfig(),
    waitForConnections: true,
    connectionLimit: 10,
    queueLimit: 0,
  });
}
