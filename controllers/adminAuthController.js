const adminModel = require("../models/adminModel");
const bcrypt = require("bcrypt");
const jwt = require("jsonwebtoken");
const { generateToken } =require("../utils/generateToken");

const adminSignup = async (req , res) => {
    try{
        let { fullname , email , password } = req.body;

        if(!fullname || !email || !password){
            req.flash("message" , "Fill all info");
            return res.redirect("/admin/signin&signupPage");
        }

        bcrypt.genSalt(10 , (err , salt)=>{
            bcrypt.hash(password , salt , async (err , hash)=>{
                if(err){
                    res.send(err.message);
                }else{
                    let user = await adminModel.create({
                        fullname,
                        email,
                        password : hash
                    });

                    let token = generateToken(user);
                    res.cookie("token" , token);
                    req.flash("message" , "Admin account created successfully.");
                    res.redirect("/product/allCreatedProductPage");    
                }
            });
        });
    }catch(err){
        res.send(err.messege);
    }
}

const adminSignin = async (req , res)=> {
    try{
        let { email , password } = req.body;
        
        if(!email || !password){
            req.flash("message" , "Fill all info");
            return res.redirect("/admin/signin&signupPage");
        }

        let admin = await adminModel.findOne({email});
        if(!admin){
            req.flash("message" , "Email or Password is incorrect");
            return res.redirect("/admin/signin&signupPage");
        }

        bcrypt.compare(password , admin.password , (err , result) =>{
            if(result){
                let token = generateToken(admin);
                res.cookie("token" , token);
                req.flash("message" , "Admin Loged in successfully.");
                res.redirect("/product/allCreatedProductPage");
            }else{
                req.flash("message" , "Email or Password is incorrect");
                return res.redirect("/admin/signin&signupPage");
            }
        });
    }catch(err){
        res.send(err.message);
    }
}

const adminSignout = async (req , res) => {
    res.clearCookie("token");
    req.flash("message" , "Log out successfully.");
    res.redirect("/")
}

const deleteAccount = async (req , res) => {
    try{
        let token = req.cookies.token;
        let info = jwt.verify(token , process.env.JWT_SECRET);
        let email = info.email;
        let admin = await adminModel.findOneAndDelete({ email });
        req.flash("message" , "Account deleted successfully.");
        res.redirect("/");
    }catch(err){
        res.send(err.message);
    }
}

module.exports = { adminSignup , adminSignin , adminSignout , deleteAccount};