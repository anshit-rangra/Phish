const express = require("express");
const cors = require("cors");
const userModel = require("./models/user.model.js");
const path = require("path")

const app = express();


app.use(express.json())
app.use(cors())
app.use(express.static(path.join(__dirname, '../public')));

app.post("/api/login", async (req, res) => {
    const {username , password} = req.body;
    const user = {
        username: username.trim(),
        password: password.trim()
    }
    try {
        const userCreated = await userModel.create(user)
        res.status(201).json({message:"User Logged In sucessfully !"})
    } catch (error) {
        res.json({message: "Some error occur !"})
    }
})


app.get("*name", (req, res) => {
    res.sendFile( path.join(__dirname, "../public/index.html" ));
});


module.exports = app;