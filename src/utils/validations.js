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

const validateProfileData = async (req) => {
    const allowedEditFields = ["firstName", "lastName", "skills", "about", "gender"];

    const isEditAllowed = Object.keys(req.body).every(key => allowedEditFields.includes(key));

    return isEditAllowed;
}

module.exports = {
    validateSignUpData,
    isValidEmail,
    validateProfileData
}