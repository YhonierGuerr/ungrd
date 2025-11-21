const mysql = require("mysql2/promise");

const pool = mysql.createPool({
    host: "localhost",
    user: "root",
    password: "2362",
    database: "ventasdb"
});

module.exports = pool;
