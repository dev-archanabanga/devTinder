const express = require("express");
const connectDb = require('./config/database');
const cookiesParser = require('cookie-parser');
const authRouter = require('./routes/auth');
const profileRouter = require('./routes/profile');
const requestRouter = require('./routes/request');

const app = express();

app.use(express.json());
app.use(cookiesParser());

app.use("/",authRouter);
app.use("/",profileRouter);
app.use("/",requestRouter);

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