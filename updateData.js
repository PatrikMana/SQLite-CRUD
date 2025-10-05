const db = require("./db")
const readlineSync = require('readline-sync');

const updateRow = () => {
    const id = Number(readlineSync.question('Zadejte ID produktu k úpravě: '))
    const name = readlineSync.question('Zadejte nový název produktu: ')

    db.run(
        `UPDATE products SET name = "${name}" WHERE id = ?`,
        [id],
        function (error) {
            if (error) {
                throw new Error(error.message);
            }
            console.log(`Updated ${this.changes} row(s)`);
        }
    )
}

updateRow();