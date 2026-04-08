const Database = require("better-sqlite3");
const fs = require("fs");
const path = require("path");

const dbPath = path.join(__dirname, "..", "..", "pos.db");
const sqlPath = path.join(__dirname, "..", "database", "init.sql");

const db = new Database(dbPath);
db.pragma("foreign_keys = ON");

function initDatabase() {
  const sql = fs.readFileSync(sqlPath, "utf8");
  db.exec(sql);
}

module.exports = { db, initDatabase };