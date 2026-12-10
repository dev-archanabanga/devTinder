const express = require("express");
const connectDb = require('./config/database');
const app = express();
const User = require('./models/user');

app.use(express.json());

app.post("/signup", async (req,res) => {
    const user = new User(req.body)
    try{
        await user.save();
        res.send("User added sucessfully");
    }
    catch(err){
        res.status(500).send("User saved failed " + err);
    }
})

app.get("/user", async (req,res) => {
    const userEmail = req.body.emailId
    try{
        const user = await User.find({emailId: userEmail});
        if(user.length === 0){
            res.status(500).send("User not found");
        }
        res.send(user);
    }
    catch(err){
        res.status(500).send("Something went wrong");
    }
})

app.get("/feed", async (req,res) => {
    try{
        const user = await User.find({});
        if(user.length === 0){
            res.status(500).send("No User found");
        }
        res.send(user);
    }
    catch(err){
        res.status(500).send("Something went wrong");
    }
})

app.delete("/deleteUser", async (req,res) => {
    const userId = req.body.userId;
    try{
        await User.findByIdAndDelete(userId);
        res.send("User deleted successfully");
    }
    catch(err){
        res.status(500).send("Something went wrong");
    }
})

app.patch("/updateUser/:userId", async (req,res) => {
    const userId = req.params?.userId;
    const data = req.body;
    const ALLOWED_UPDATES = ["password", "about", "gender", "skills"];

    try{

        const isUpdateAllowed = Object.keys(data).every(key => ALLOWED_UPDATES.includes(key));

        if(!isUpdateAllowed){
            throw new Error("Update not allowed");
        }
        const result = await User.findByIdAndUpdate({_id: userId}, data, 
            {
                returnDocument: "after",
                runValidators: true
            },);
        res.send(result);
    }
    catch(err){
        res.status(500).send("Something went wrong " + err);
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