const mongoose = require("mongoose");
const config = require("config");

const dbgr = require("debug")("development:mongodb");

mongoose
    .connect(`${config.get("mongoURL")}/${config.get("appname")}`)
    .then(()=>{
        dbgr("Connected to mongoDB.");
    })
    .catch((err)=>{
        dbgr(err.message);
    });

module.exports = mongoose.connection;