const jwt = require("jsonwebtoken");
const adminModel = require("../models/adminModel");

module.exports = async (req , res , next) => {
    let token = req.cookies.token;
    if(!token){
        return res.send("You don't have cookie");
    }

    try{
        let decoded = jwt.verify(token , process.env.JWT_SECRET);
        let admin = await adminModel.findOne({ email : decoded.email})

        if(!admin){
            res.send("You don't have authority to access this page.");
        }

        req.admin = admin;
        next();
    }catch(err){
        res.send(err.message);
    }
}