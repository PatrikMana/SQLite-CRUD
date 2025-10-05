const sqlite3 = require("sqlite3").verbose();
const filepath = "./products.db";
const fs = require("fs");

function createConnection() {
    if (fs.existsSync(filepath)) {
        return new sqlite3.Database(filepath);
    } else {
        const db = new sqlite3.Database(filepath, (error) => {
            if (error) {
                return console.error(error.message);
            }
            //vytvoření tabulky
            createTable(db);
        });
        console.log("Connection has been established");
        return db;
    }
}

function createTable(db) {
    db.exec(
        `CREATE TABLE products(
            ID INTEGER PRIMARY KEY AUTOINCREMENT,
            name VARCHAR(50) UNIQUE NOT NULL,
            price integer NOT NULL,
            category VARCHAR(50) NOT NULL,
            description TEXT(100) NOT NULL
        );`
    )
}

module.exports = createConnection();