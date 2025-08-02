const jwt = require("jsonwebtoken");
const adminModel = require("../models/adminModel");

module.exports = async (req , res , next) => {
    let token = req.cookies.token;
    if(!token){
        req.flash("message" , "Something went wrong.");
        return res.redirect("/");
    }

    try{
        let decoded = jwt.verify(token , process.env.JWT_SECRET);
        let admin = await adminModel.findOne({ email : decoded.email})

        if(!admin){
            req.flash("message" , "You don't have authority to access this page.");
            return res.redirect("/");
        }

        req.admin = admin;
        next();
    }catch(err){
        res.send(err.message);
    }
}