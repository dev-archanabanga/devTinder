const mongoose = require('mongoose');
const validator = require('validator');
const bcrypt = require('bcrypt');
const jwt = require('jsonwebtoken');

const userSchema = new mongoose.Schema({
    firstName: {
        type: String,
        required: true,
        minLength: 4,
        maxLength: 50
    },
    lastName: {
        type: String,
        minLength: 2,
        maxLength: 50
    },
    emailId:{
        type: String,
        required: true,
        unique: true,
        trim:true,
        maxLength: 50,
        validate(value){
            if(!validator.isEmail(value)){
                throw new Error("Invalid Email Id");
            }
        }
    },
    password:{
        type: String,
        required: true,
        maxLength: 100,
        validate(value){
            if(!validator.isStrongPassword(value)){
                throw new Error("Enter Strong password");
            }
        }
    },
    age:{
        type: Number,
        min: 18
    },
    about:{
        type: String,
        default: "This is the default about user"
    },
    gender:{
        type: String,
        validate(value){
            if(!["Male", "Female", "Others"].includes(value)){
                throw new Error("Gender data is not valid");
            }
        }
    },
    skills:{
        type: [String],

    }
}, {
    timestamps: true
});

userSchema.methods.getJWT = async function(){
    const user = this;
    const token = await jwt.sign({_id : user._id}, 'dev@Tinder$20', {
        expiresIn: "7d"
    });
    return token;
}

userSchema.methods.validatePassword = async function(passwordInput) {
    const user = this;
    const isPasswordValid = await bcrypt.compare(passwordInput, user.password);
    return isPasswordValid;
}

const User = mongoose.model("User", userSchema, "user");

module.exports = User;