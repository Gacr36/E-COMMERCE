//CONEXION

const mysql = require("mysql2");

console.log("Diagnóstico MySQL:", {
  usuario: process.env.DB_USER,
  passwordDetectada: Boolean(process.env.DB_PASSWORD),
  longitudPassword: process.env.DB_PASSWORD?.length,
});

const pool = mysql.createPool({
  host: process.env.DB_HOST || "localhost",
  port: Number(process.env.DB_PORT) || 3306,
  user: process.env.DB_USER || "root",
  password: process.env.DB_PASSWORD || "",
  database: process.env.DB_NAME || "ecommerce",
  waitForConnections: true,
  connectionLimit: 10,
  queueLimit: 0,
  allowPublicKeyRetrieval: true,
});

pool.getConnection((err, conn) => {
  if (err) {
    console.error("Error en la conexión con el SGBD:", err.message);
  } else {
    console.log(`Conectado a MySQL (${process.env.DB_HOST || "localhost"})`);
    conn.release();
  }
});

module.exports = pool.promise();
