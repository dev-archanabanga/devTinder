const express = require('express');
const {userAuth} = require('../middleware/auth');
const {validateProfileData} = require('../utils/validations');

const profileRouter = express.Router();

profileRouter.get("/profile/view", userAuth, async (req,res) => {
    try{
        const user = req.user;
        res.send(user);
    }
    catch(err){
        res.status(500).send("Failed to fetch profile data " + err);
    }
})


profileRouter.patch("/profile/edit", userAuth, async (req,res) => {
    try{
        if(!validateProfileData(req)){
            throw new Error("Invalid Edit Request");
        }
        const loggedInUser = req.user;

        Object.keys(req.body).forEach(key => loggedInUser[key] = req.body[key]);
        await loggedInUser.save();
        res.json({
            message : `${loggedInUser.firstName} your profile is updated successfully`,
            data: loggedInUser
        });
    }
    catch(err){
        res.status(500).send("Failed to edit profile data " + err);
    }
})

module.exports = profileRouter;