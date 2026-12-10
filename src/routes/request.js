const express = require('express');
const {userAuth} = require('../middleware/auth');

const requestRouter = express.Router();

requestRouter.get("/sendConnectionRequest", userAuth, async (req,res) => {
    try{
        const user = req.user;
        res.send(`${user.firstName} send the connection request`);
    }
    catch(err){
        res.status(500).send("Failed to send the request" + err);
    }
})

module.exports = requestRouter;