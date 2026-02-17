const mysql = require("mysql2");

// Détection environnement
const isProduction = process.env.DB_HOST && process.env.DB_SSL === "true";

const connection = mysql.createConnection({
  host: process.env.DB_HOST || "127.0.0.1",
  port: Number(process.env.DB_PORT || 3306),
  user: process.env.DB_USER || "root",
  password: process.env.DB_PASSWORD || "root",
  database: process.env.DB_NAME || "gestion_articles",
  charset: "utf8mb4",

  // 🔐 SSL uniquement si demandé (Aiven / Render)
  ssl: isProduction
    ? { rejectUnauthorized: false }
    : false,
});

connection.connect((err) => {
  if (err) {
    console.error("❌ Erreur connexion MySQL:", err);
    return;
  }

  console.log("✅ Connecté à la base MySQL");

  // Force UTF8 session
  connection.query(
    "SET NAMES utf8mb4 COLLATE utf8mb4_0900_ai_ci",
    (e) => {
      if (e) console.error("Erreur SET NAMES:", e);
    }
  );
});

module.exports = connection;
