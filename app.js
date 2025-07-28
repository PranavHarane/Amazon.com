const express = require("express")
const app = express();
const path = require("path");
const cookieparser = require("cookie-parser");
const expressLayouts = require("express-ejs-layouts");
const expressSession = require("express-session");
const flash = require("connect-flash");
const dbgr = require("debug")("development:server");

require('dotenv').config();
const PORT = process.env.PORT || 3000;

const indexRouter = require("./routes/indexRouter");
const userRouter = require("./routes/userRouter");
const productRouter = require("./routes/productRouter");
const adminRouter = require("./routes/adminRoute");

const db = require("./config/mongoose-connection");

app.use(express.json());
app.use(express.urlencoded({ extended : true}));
app.set("view engine" , "ejs");
app.use(express.static(path.join(__dirname , "public")));
app.use(expressLayouts);
app.set("layout" , "./layouts/main");
app.use(cookieparser());
app.use(flash());
app.use(expressSession({
    secret : process.env.JWT_SECRET ,
    resave : false ,
    saveUninitialized : false
}));

app.use("/" , indexRouter);
app.use("/user" , userRouter);
app.use("/product" , productRouter);
app.use("/admin" , adminRouter);

app.listen(PORT , (req , res) =>{
    dbgr("server is running....");
});