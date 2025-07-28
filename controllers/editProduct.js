const productModel = require("../models/mobileModel");

module.exports = async (req , res) => {
    let updatedProduct = await productModel.findOneAndUpdate(
        {_id : req.params.productId},
        { $set : req.body },
        { new : true , runValidators : true}
    )
    req.flash("message" , "Product is updated successfully.");
    res.redirect("/product/allCreatedProductPage");
}