const multer = require("multer");
const path = require("path");

const storage = multer.diskStorage({
    destination : (req , file , cb) => {
        cb(null , path.join(__dirname , '../public/images/uploads'));
    },
    filename : (req , file , cb) => {
        const fileName = `${file.originalname}-${Date.now()}.jpg`;
        cb(null , fileName);
    }
});

module.exports.uploads = multer({storage});