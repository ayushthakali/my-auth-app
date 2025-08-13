const sqlite3 = require("sqlite3").verbose();

const db = new sqlite3.Database("./userInfo.db", (err) => {
  if (err) {
    console.err("Couldn't connect to database.", err);
  } else {
    console.log("Successful connection to database.");
  }
});

module.exports = db;
