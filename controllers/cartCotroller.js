const userModel = require("../models/userModel")

let addToCart = async (req , res ) => {
    try{
        let user = await userModel.findOne({ email : req.user.email});
        user.cart.push(req.params.productId);
        await user.save();
        req.flash("message" , "Added to cart successfully.");
        res.redirect("/cart");
    }catch(err){
        res.send(err.message);
    }
}

let deleteFromCart = async (req , res ) => {
    try{
        let user = await userModel.findOne({ email : req.params.userEmail});
        user.cart = user.cart.filter((product) => {
            if( product.toString() !== req.params.productId ){
                return product;
            }
        });
        await user.save();
        res.redirect("/cart");
    }catch(err){
        res.send(err.message);
    }
}

module.exports = { addToCart , deleteFromCart }