import mysql from "mysql2/promise";

const pool = mysql.createPool({
  host: "localhost",
  user: "root",
  password: "123456",
  database: "mySqlDB",
  port: 3306,
});

await pool.query(
  "CREATE TABLE customers (name VARCHAR(255), address VARCHAR(255))"
);
