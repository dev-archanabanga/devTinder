const express = require("express");
const connectDb = require('./config/database');
const app = express();
const User = require('./models/user');

app.post("/signup", async (req,res) => {
    const user = new User({
        firstName: "Archana",
        lastName: "Banga",
        emailId: "archanabanga@gmail.com",
        password: "archana@123",
        age:"33",
        gender: "Female"
    })
    try{
        await user.save();
        res.send("User added sucessfully");
    }
    catch(err){
        res.status(500).send("User saved failed");
    }
})

connectDb().
    then(() => {
        console.log("Database connected successfully!!");
        app.listen(3000, () => {
            console.log("Server is listening on port 3000");  
        });
    }).
    catch(() => {
        console.log("Database connection failed!!");
    });