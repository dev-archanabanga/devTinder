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


app.listen(3000, () => {
    console.log("Server is listening on port 3000");
});