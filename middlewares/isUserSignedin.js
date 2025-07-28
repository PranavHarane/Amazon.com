const jwt = require("jsonwebtoken");
const userModel = require("../models/userModel");

module.exports = async (req , res , next) => {
    let token = req.cookies.token;
    if(!token){
        return res.redirect("/user/userSigninPage");
    }

    try{
        let decoded = jwt.verify(token , process.env.JWT_SECRET);
        let user = await userModel.findOne({ email : decoded.email});
        if(!user){
            return res.redirect("/user/userSignupPage");
        }

        req.user = user;
        next();
    }catch(err){
        res.send(err.message);
    }
}