import mysql from "mysql2/promise";

async function test() {
  const conn = await mysql.createConnection({
    host: "127.0.0.1",
    user: "root",
    password: "mypassword",
    database: "hono_drizzle_db",
  });

  const [rows] = await conn.query("SELECT 1 + 1 AS result");
  console.log(rows);

  await conn.end();
}

test();