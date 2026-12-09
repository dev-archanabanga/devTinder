console.log("Starting a project");

const express = require("express");

const app = express();
const {adminAuth} = require("./middleware/auth");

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

app.get("/profile",(req, res,next) => {
    next();
    // res.send("Profile Route Handler 1");
    
}, 
(req, res,next) => {
//    res.send("Profile Route Handler 2");
    next();
}, 
(req, res,next) => {
//    res.send("Profile Route Handler 3");
    next()
})

///profile route Handler can also be seperate route
app.get("/profile",(req, res,next) => {
    res.send("Profile Route Handler 4"); 
})

/**
 * Req will be validated here directly
 * if invalid not go to next handler
 */
app.use("/admin", adminAuth);

app.get("/admin/getAllUser" ,(req,res,next) => {
    res.send("Send all user data");
})

app.delete("/admin/deletUser" ,(req,res,next) => {
    try{
        throw new Error("Unhandled error")
        res.send("user deleted");
    }
    catch(err){
        res.status(500).send("User deletion failed");
    }
})

app.get("/error", (req,res,next) => {
    throw new Error("Unhandled error")
    res.send("error route");
})

/**
 * generic route accepts all routes if unmatched above
 */
app.use("/", (err,req,res,next) => {
    if(err){
        res.status(500).send("Something went wrong");
    }
})

app.listen(3000, () => {
    console.log("Server is listening on port 3000");
});