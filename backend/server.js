require("dotenv").config()
const app = require("./src/app.js")
const connectdb = require("./src/db/db.js")


connectdb().then(() => {
    console.log("Database is connected sucessfully !")

    app.listen(2999, () => {
        console.log("Server is running on port 2999")
    })

}).catch((error) => {
    console.log(error);
    console.log("Error while connecting with database")
})