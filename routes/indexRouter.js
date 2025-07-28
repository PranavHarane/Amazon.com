const express = require("express");
const router =  express.Router();
const isUserSignedin = require("../middlewares/isUserSignedin");
const categoryModel = require("../models/categoryModel");
const productModel = require("../models/mobileModel");
const { addToCart , deleteFromCart } = require("../controllers/cartCotroller");
const userModel = require("../models/userModel");

router.get("/" , async (req , res) => {
    let categories = await categoryModel.find();
    let message = req.flash("message");
    res.render("index" , { title : "Amazon.com" ,  partial : "header" , categories , message });
});

router.get("/flashMess" , (req , res) => {
    req.flash("message" , "The fuctionality is not added for this element.");
    res.redirect("/");
});

router.get("/account" , isUserSignedin , (req ,res)=>{
    res.render("account", {title : "Account Page" , partial : "header"});
});

router.get("/returns-orders" , isUserSignedin , (req ,res)=>{
    res.render("returns-orders", { title : "Returns and Orders Page" , partial : "header" });
});

router.get("/addToCart/:productId" , isUserSignedin , addToCart);

router.get("/cart" , isUserSignedin , async (req ,res)=>{
    let message = req.flash("message");
    let user = await userModel.findOne({email : req.user.email}).populate("cart");
    if(user.cart == 0){
        res.render("emptyCart" , { title : "Cart Page" ,  partial : "header" });
    }else{
        res.render("shoppingcart" , { title : "Cart Page" ,  partial : "header" , user , message});
    }
});

router.get("/deleteFromCart/:userEmail/:productId" , deleteFromCart );

router.get("/filteredProducts/:productBrand" , async (req , res) => {
    let products = await productModel.find({brand : req.params.productBrand});
    res.render("searchedProductsPage" , { title : "Product Page" , partial : "header" , products});
});

module.exports = router;