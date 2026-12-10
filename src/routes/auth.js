const express = require('express');
const User = require('../models/user');
const {validateSignUpData, isValidEmail} = require('../utils/validations');
const bcrypt = require('bcrypt');

const authRouter = express.Router();

authRouter.post("/signup", async (req,res) => {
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

authRouter.post("/login", async (req,res) => {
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

authRouter.get("/logout", async (req,res) => {
    try{
        /** 
        res.cookie("token", null, {
            expires: new Date(Date.now())
        })
        res.send("Logout sucessfull");
        */
        
        //chaining
         res.cookie("token", null, {
            expires: new Date(Date.now())
        }).send("Logout sucessfull");
    }
    catch(err){
        res.status(500).send("Logout failed " + err);
    }
})


module.exports = authRouter;