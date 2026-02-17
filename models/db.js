// 1. On enlève "/promise" pour revenir au mode standard
const mysql = require('mysql2'); 
require('dotenv').config();

// 2. On crée le Pool (c'est mieux qu'une seule connexion pour TiDB)
const pool = mysql.createPool({
  host: process.env.DB_HOST,
  port: Number(process.env.DB_PORT || 4000),
  user: process.env.DB_USER,
  password: process.env.DB_PASSWORD,
  database: process.env.DB_NAME,
  
  // LE PLUS IMPORTANT : La config SSL pour TiDB
  ssl: {
      minVersion: 'TLSv1.2',
      rejectUnauthorized: true
  },

  // Ces options gardent la connexion vivante
  waitForConnections: true,
  connectionLimit: 5,
  queueLimit: 0,
  enableKeepAlive: true,
  keepAliveInitialDelay: 10000
});

// 3. Petit test de connexion (facultatif, juste pour vérifier au démarrage)
pool.getConnection((err, connection) => {
  if (err) {
    console.error("❌ Erreur de connexion TiDB :", err.message);
  } else {
    console.log("✅ Connecté à TiDB Cloud (Mode Callback) !");
    connection.release(); // Très important de relâcher la connexion
  }
});

// 4. On exporte le pool. 
// L'avantage de mysql2, c'est que pool.query() s'utilise EXACTEMENT comme connection.query()
module.exports = pool;