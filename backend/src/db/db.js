const mongoose = require("mongoose");

async function connectdb(){
    try {
        await mongoose.connect(process.env.MONGODB_URI)
    } catch (error) {
        console.log("Did not connect with database")
        console.log(error)
    }
}

module.exports = connectdb;