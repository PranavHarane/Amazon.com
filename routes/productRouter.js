const express = require("express");
const router = express.Router();
const isAdminSignedin = require("../middlewares/isAdminSignedin");
const { createProduct } = require("../controllers/createProductController");
const { createCategory } = require("../controllers/createCategoryController");
const productModel = require("../models/mobileModel");
const { uploads } = require("../middlewares/multer");
const editProduct = require("../controllers/editProduct");
const searchProduct = require("../controllers/searchProduct");

router.get("/product" , (req ,res)=>{
    res.render("searchedProductsPage" , { title : "Product Page" , partial : "header"});
});

router.get("/detailedProduct/:productId" , async (req ,res)=>{
    let product = await productModel.findOne({ _id : req.params.productId});
    res.render("detailedProduct" , { title : "Product Detail Page" , partial : "header" , product });
});

router.get("/createCategoryPage" , isAdminSignedin , (req , res) => {
    let message = req.flash("message");
    res.render("createCategory" , { title : "Create Category Page" , partial : "adminHeader" , message});
});

router.post("/createCategory" , uploads.single("image") , createCategory);

router.get("/createProductPage" , isAdminSignedin , (req , res) => {
    let message = req.flash("message");
    res.render("createProductPage" , { title : "Create Product Page" , partial : "adminHeader" , message});
});

router.post("/createProduct" , uploads.single("image") , createProduct);

router.get("/allCreatedProductPage" , isAdminSignedin , async (req , res) => {
    let message = req.flash("message");
    let products = await productModel.find();
    res.render("allCreatedProduct" , { title : "All Created Products Page" , partial : "adminHeader" , products , message});
});

router.get("/editProductPage/:productId" , isAdminSignedin , async (req , res) => {
    let product = await productModel.findOne({_id : req.params.productId});
    res.render("editProductPage" , { title : "Edit Product Page" , partial : "adminHeader" , product});
});

router.post("/editProduct/:productId" , uploads.single("image") , editProduct);

router.get("/searchProduct" , searchProduct );

module.exports = router;