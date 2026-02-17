const mysql = require("mysql2/promise");
require('dotenv').config();

// Pas besoin de condition complexe : TiDB exige TOUJOURS le SSL.
const pool = mysql.createPool({
  host: process.env.DB_HOST,
  port: Number(process.env.DB_PORT || 4000),
  user: process.env.DB_USER,
  password: process.env.DB_PASSWORD,
  database: process.env.DB_NAME,
  
  // Configuration SSL OBLIGATOIRE pour TiDB (même en dev)
  ssl: {
      minVersion: 'TLSv1.2',
      rejectUnauthorized: true
  },

  waitForConnections: true,
  connectionLimit: 5,
  queueLimit: 0,
  enableKeepAlive: true,
  keepAliveInitialDelay: 10000
});

// Test de connexion
(async () => {
  try {
    const connection = await pool.getConnection();
    console.log("✅ Connecté à TiDB Cloud avec SSL !");
    connection.release();
  } catch (err) {
    console.error("❌ Erreur connexion TiDB:", err.message);
  }
})();

module.exports = pool;