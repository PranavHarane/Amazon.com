const productModel = require("../models/mobileModel");

module.exports.createProduct = async (req , res) => {
    try{
        let { description , brandURL , price , color , size , style , brand , operatingSystem , ramMemory , CPUModel , CPUSize , memoryStorage , about} = req.body;
        
        newcolor = color.filter((val) => {
            if (val !== null){
                return val;
            }
        })

        newsize = size.filter((val) => {
            if (val !== null){
                return val;
            }
        })

        newstyle = style.filter((val) => {
            if (val !== null){
                return val;
            }
        })
        
        let product = await productModel.create({
            image : req.file.filename ,
            description ,
            brandURL ,
            price ,
            color : newcolor ,
            size : newsize ,
            style : newstyle ,
            brand ,
            operatingSystem ,
            ramMemory,
            CPUModel ,
            CPUSize ,
            memoryStorage ,
            about 
        });
        req.flash("message" , "Product is created successfully.");
        res.redirect("/product/createProductPage");
    }catch(err){
        res.send(err.message);
    }
}