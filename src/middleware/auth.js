/**
 * use case of middleware or multiple route handler
 * common logic for all admin route
 */
const adminAuth = (req,res,next) => {
    const isAuthorsied = true;//based on some token logic
    if(isAuthorsied){
        next();
    }
    else{
        res.status(401).send("Unauthorized");
    }
}

module.exports = {
    adminAuth
}