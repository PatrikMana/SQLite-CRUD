const db = require("./db")

const selectRows = () => {
    db.each(
        `SELECT * FROM products`,
        (error, row) => {
            if (error) {
                throw new Error(error.message);
            }
            console.log(row);
        }
    )
}

selectRows();