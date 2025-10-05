const db = require("./db")
const readlineSync = require('readline-sync');

async function insertRow(){
    const name = readlineSync.question('Zadejte nazev produktu: ')
    const price = Number(readlineSync.question('Zadejte cenu produktu: '))
    const category = readlineSync.question('Zadejte kategorii produktu: ')
    const description = readlineSync.question('Zadejte popis produktu: ')
    
    db.run(
    `INSERT INTO products (name, price, category, description) VALUES (?, ?, ?, ?);`,
    [name, price, category, description],
    function(error){
            if(error){
                console.error(error.message);
            }
            console.log(`Inserted a row with ID: ${this.lastID}`)
        }
    )
}
insertRow();