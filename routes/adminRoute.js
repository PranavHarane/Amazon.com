const express = require("express");
const router = express.Router();
const { adminSignup , adminSignin , adminSignout , deleteAccount}= require("../controllers/adminAuthController");
const adminModel = require("../models/adminModel");

router.get("/signin&signupPage", async (req , res) => {
    let isownerExists = await adminModel.countDocuments();
    let message = req.flash("message");
    if(isownerExists > 0){
        res.render("adminSignin" , { title : "Admin Signin Page" , partial : "none" , message});
    }else{
        res.render("adminSignup" , { title : "Admin Signup Page" , partial : "none" , message});
    }
});

router.post("/adminSignup", adminSignup);

router.post("/adminSignin" , adminSignin);

router.get("/adminSignout" , adminSignout);

router.get("/deleteAccount" , deleteAccount);

module.exports = router;