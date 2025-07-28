const { request } = require("express");
const categoryModel = require("../models/categoryModel");

module.exports.createCategory = async (req , res) => {
    try{
        let { brand , image , heading , tag } = req.body;

        let category = await categoryModel.create({
            brand , 
            heading ,
            image: req.file.filename ,
            tag
        });
        req.flash("message" , "Category is created successfully.");
        res.redirect("/product/createCategoryPage");

    }catch(err){
        res.send(err.message);
    }
}