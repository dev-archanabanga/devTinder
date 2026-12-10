const express = require("express");
const connectDb = require('./config/database');
const User = require('./models/user');
const {validateSignUpData, isValidEmail} = require('./utils/validations');
const bcrypt = require('bcrypt');
const cookiesParser = require('cookie-parser');
const jwt = require('jsonwebtoken');

const app = express();

app.use(express.json());
app.use(cookiesParser());

app.post("/signup", async (req,res) => {
     try{
        validateSignUpData(req);
        const {firstName, lastName, emailId, password, gender, about, skills} = req.body;
        const passwordHash = await bcrypt.hash(password, 10);
        const user = new User({
            firstName,
            lastName,
            emailId,
            password: passwordHash,
            gender,
            about,
            skills
        });
        await user.save();
        res.send("User added sucessfully");
    }
    catch(err){
        res.status(500).send("User saved failed " + err);
    }
})

app.post("/login", async (req,res) => {
    try{
        const { emailId, password} = req.body;
        isValidEmail(emailId);
        const user = await User.findOne({emailId: emailId});
        if(!user){
            throw new Error("Invalid Credentials");
        }
        const isPasswordValid = await bcrypt.compare(password, user.password);
        if(!isPasswordValid){
            throw new Error("Invalid Credentials");
        }
        const token = await jwt.sign({_id : user._id}, 'dev@Tinder$20');
        res.cookie("token", token);
        res.send("Login sucessfull");
    }
    catch(err){
        res.status(500).send("Login failed " + err);
    }
})

app.get("/profile", async (req,res) => {
    try{
        const cookies = req.cookies;
        const {token} = cookies;
        if(!token){
            throw new Error("Invalid Token");
        }
        // console.log("Cookie", cookies);
        const decodedMessage = await jwt.verify(token, 'dev@Tinder$20');
        // console.log("decodedMessage", decodedMessage);
        const {_id: userId} = decodedMessage;
        const user = await User.findById(userId);
        if(!user){
            throw new Error("Invalid Token");
        }
        res.send(user);
    }
    catch(err){
        res.status(500).send("Failed to fetch profile data " + err);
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