const express = require("express");
const router =  express.Router();
const { userSignup , userSignin , userSignout , deleteAccount} = require("../controllers/userAuthController");

router.get("/userSignupPage" , (req , res) => {
    let message = req.flash("message");
    res.render("userSignup" , {title : "User Signup Page" , partial : "none" , message});
});

router.post("/userSignup" , userSignup);

router.get("/userSigninPage" , (req , res) => {
    let message = req.flash("message");
    res.render("userSignin" , { title : " User Signin Page" , partial : "none" , message});
});

router.post("/userSignin" , userSignin);

router.get("/userSignout" , userSignout);

router.get("/deleteAccount" , deleteAccount);

module.exports = router;