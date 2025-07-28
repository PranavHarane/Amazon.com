let productModel = require("../models/mobileModel");

module.exports = async (req , res ) => {
    let searchValue = req.query.searchValue; 
    
    let products = await productModel.find(
        { $text : 
            { $search: searchValue , $caseSensitive: false }
        },
        { 
            score : { $meta : "textScore"}
        }
    ).sort({ score : { $meta : "textScore"}});

    res.render("searchedProductsPage" , { title : "Searched Products Page" , partial : "header" , products });

}