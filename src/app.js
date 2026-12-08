console.log("Starting a project");

const express = require("express");

const app = express();

app.get("/user/:userId",(req, res) => {
    console.log(req.params);
   res.send({"firstname": "Archana", "lastname": "Banga", "params" : req.params});
})


app.get("/user",(req, res) => {
    console.log(req.query);
   res.send({"firstname": "Archana", "lastname": "Banga", "query" : req.query});
})


app.post("/user",(req, res) => {
   res.send("User saved successfully");
})

app.use("/user",(req, res) => {
   res.send("Request Received for user");
})

/**
 * Multiple route Handler
 * Different ways to use route handler, it can be array, mix of array and normal
 * app.use("route", [rH1, rH2, rH3, rH4, rH5])
 * app.use("route", rH1, rH2, rH3, [rH4, rH5])
 * app.use("route", rH1, rH2, rH3, rH4, rH5)
 * 
 * */

app.use("/profile",(req, res,next) => {
    next();
    // res.send("Profile Route Handler 1");
    
}, 
(req, res,next) => {
//    res.send("Profile Route Handler 2");
    next();
}, 
(req, res) => {
   res.send("Profile Route Handler 3");
})


app.listen(3000, () => {
    console.log("Server is listening on port 3000");
});