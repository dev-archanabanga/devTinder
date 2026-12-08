console.log("Starting a project");

const express = require("express");

const app = express();

app.use((req, res) => {
   res.send("Request Recived");
})

app.listen(3000, () => {
    console.log("Server is listening on port 3000");
});