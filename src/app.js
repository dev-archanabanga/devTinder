const express = require("express");
const connectDb = require('./config/database');
const User = require('./models/user');
const {validateSignUpData, isValidEmail} = require('./utils/validations');
const bcrypt = require('bcrypt');
const cookiesParser = require('cookie-parser');
const jwt = require('jsonwebtoken');
const {userAuth} = require('./middleware/auth');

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
        const isPasswordValid = await user.validatePassword(password);
        if(!isPasswordValid){
            throw new Error("Invalid Credentials");
        }
        const token = await user.getJWT();
        res.cookie("token", token, {
            expires: new Date(Date.now() + 8 * 3600000)
        });
        res.send("Login sucessfull");
    }
    catch(err){
        res.status(500).send("Login failed " + err);
    }
})

app.get("/profile", userAuth, async (req,res) => {
    try{
        const user = req.user;
        res.send(user);
    }
    catch(err){
        res.status(500).send("Failed to fetch profile data " + err);
    }
})

app.get("/sendConnectionRequest", userAuth, async (req,res) => {
    try{
        const user = req.user;
        res.send(`${user.firstName} send the connection request`);
    }
    catch(err){
        res.status(500).send("Failed to send the request" + err);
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