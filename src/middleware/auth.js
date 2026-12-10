const jwt = require('jsonwebtoken');
const User = require('../models/user');

const userAuth = async (req,res,next) => {
    const {token} = req.cookies;
    if(!token){
        throw new Error("Invalid Token");
    }
    const decodeObj = await jwt.verify(token, 'dev@Tinder$20');
    const {_id: userId} = decodeObj;
    if(!userId){
        throw new Error("Invalid user Id");
    }
    const user = await User.findById(userId);
    if(!user){
         throw new Error("No user found");
    }
    req.user = user;
    next();
}

module.exports = {
    userAuth
}