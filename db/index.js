const dbType = process.env.DB_TYPE || "memory";

let db;

if (dbType === "postgres") {
  db = require("./postgres");
} else {
  db = require("./memory");
}

module.exports = db;
