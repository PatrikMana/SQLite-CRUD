const readlineSync = require('readline-sync');
const db = require("./db")

console.log("Vyber filtr:");
console.log("1 - Produkty začínající na zadané písmeno");
console.log("2 - Produkty dražší než zadaná cena");
console.log("3 - Produkty v zadané kategorii");

const choice = readlineSync.question('Zadejte cislo volby: ');

let sql = '';
let params = [];

switch (choice) {
    case '1':
        const letter = readlineSync.question('Zadejte pocatecni pismeno: ').toUpperCase();
        sql = "SELECT name FROM products WHERE name LIKE ?";
        params = [letter + '%'];
        break;
    case '2':
        const price = readlineSync.question('Zadejte minimalni cenu: ');
        sql = "SELECT name FROM products WHERE price > ?";
        params = [price];
        break;
    case '3':
        const category = readlineSync.question('Zadejte kategorii: ');
        sql = "SELECT name FROM products WHERE category = ?";
        params = [category];
        break;
    default:
        console.log('Neplatna volba');
        process.exit(1);
}

db.all(sql, params, (err, rows) => {
    if (err) {
        throw err;
    }
    rows.forEach((row) => {
        console.log(row);
    });
    db.close();
});