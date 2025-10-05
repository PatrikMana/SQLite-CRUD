const db = require("./db")
const readlineSync = require('readline-sync');

const deleteRow = () => {

    const id = Number(readlineSync.question('Zadejte ID produktu k odstranění: '))

    db.run(
        `DELETE FROM products WHERE id = ?`,
        [id],
        function (error) {
            if (error) {
                throw new Error(error.message);
            }
            console.log(`Deleted ${this.changes} row(s)`);
        }
    )
}

deleteRow();