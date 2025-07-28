const bcrypt = require("bcrypt");
const userModel = require("../models/userModel");
const { generateToken } = require("../utils/generateToken");
const jwt = require("jsonwebtoken");

module.exports.userSignup = async (req , res) => {
    try{
        let { fullname , email , password} = req.body;

        if(!fullname || !email || !password){
            req.flash("message" , "Fill all info");
            return res.redirect("/user/userSignupPage");
        }

        bcrypt.genSalt(10 , (err , salt) => {
            bcrypt.hash(password , salt , async (err , hash) => {
                let isUserExists = await userModel.findOne({ email });

                if(isUserExists){
                    req.flash("message" , "User already exists. Please Login");
                    return res.redirect("/user/userSignupPage");
                }else{
                    let user = await userModel.create({
                        fullname,
                        email,
                        password : hash
                    });

                    let token = generateToken(user);
                    res.cookie("token" , token);
                    req.flash("message" , "Account created succesfully.");
                    res.redirect("/");
                }
            });
        });
    }catch(err){
        res.send(err.message);
    }    
}

module.exports.userSignin = async (req , res) => {
    try{
        let { email , password} = req.body;

        if(!email || !password){
            req.flash("message" , "Fill all info");
            return res.redirect("/user/userSigninPage");
        }

        let user = await userModel.findOne({email});
        if(!user){
            req.flash("message" , "Email or Password is incorrect");
            return res.redirect("/user/userSigninPage");
        }

        bcrypt.compare(password , user.password , (err , result) => {
            if(result){
                let token = generateToken(user);
                res.cookie("token" , token);
                req.flash("message" , "Loged in successfully.");
                res.redirect("/");
            }else{
                req.flash("message" , "Email or Password is incorrect");
                return res.redirect("/user/userSigninPage");
            }
        })
    }catch(err){
        res.send(err.message);
    }
}

module.exports.userSignout = (req , res) => {
    res.clearCookie("token");
    req.flash("message" , "Log out successfully.");
    res.redirect("/");
}

module.exports.deleteAccount = async (req , res) => {
    let token = req.cookies.token;
    let userInfo = jwt.verify(token , process.env.JWT_SECRET);
    let user = await userModel.findOneAndDelete({email : userInfo.email});
    console.log(user);
    req.flash("message" , "Your account is deleted succesfully.");
    res.clearCookie("token");
    res.redirect("/");
}