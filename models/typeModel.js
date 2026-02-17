const db = require("./db");

class TypeModel {
  static getAll() {
    return new Promise((resolve, reject) => {
      db.query("SELECT * FROM types", (err, results) => {
        if (err) return reject(err);
        resolve(results);
      });
    });
  }
}

module.exports = TypeModel;
