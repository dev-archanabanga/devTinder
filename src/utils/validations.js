const validator = require('validator');

const validateSignUpData = (req) => {
    const {firstName, lastName, emailid, password} = req.body;

    if(!firstName || !lastName){
        throw new Error("Name is not valid");
    }
}

const isValidEmail = (email) => {
    if(!validator.isEmail(email)){
        throw new Error("Invalid Email Id");
    }
}

module.exports = {
    validateSignUpData,
    isValidEmail
}