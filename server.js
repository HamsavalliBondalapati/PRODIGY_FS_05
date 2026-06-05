const express = require("express");
const mongoose = require("mongoose");
const bcrypt = require("bcrypt");
const session = require("express-session");
const multer = require("multer");
const path = require("path");

const User = require("./models/User");
const Post = require("./models/Post");

const app = express();

mongoose.connect("mongodb://127.0.0.1:27017/socialmedia")
.then(() => console.log("MongoDB Connected"))
.catch(err => console.log(err));

app.use(express.urlencoded({extended:true}));
app.use(express.json());

app.use(session({
    secret:"socialmedia",
    resave:false,
    saveUninitialized:false
}));

app.use(express.static(path.join(__dirname,"public")));
app.use("/uploads",express.static(path.join(__dirname,"uploads")));

const storage = multer.diskStorage({
    destination:(req,file,cb)=>{
        cb(null,"uploads/");
    },
    filename:(req,file,cb)=>{
        cb(null,Date.now()+path.extname(file.originalname));
    }
});

const upload = multer({storage});

app.get("/",(req,res)=>{
    res.sendFile(path.join(__dirname,"public","login.html"));
});

app.get("/register",(req,res)=>{
    res.sendFile(path.join(__dirname,"public","register.html"));
});

app.get("/home.html",(req,res)=>{

    if(!req.session.user){
        return res.redirect("/");
    }

    res.sendFile(path.join(__dirname,"public","home.html"));
});

app.post("/register",async(req,res)=>{

    try{

        const {name,email,password}=req.body;

        const user=await User.findOne({email});

        if(user){
            return res.send("Email already exists");
        }

        const hash=await bcrypt.hash(password,10);

        await User.create({
            name,
            email,
            password:hash
        });

        res.redirect("/");

    }catch(err){
        console.log(err);
        res.send("Registration Failed");
    }
});

app.post("/login",async(req,res)=>{

    try{

        const {email,password}=req.body;

        const user=await User.findOne({email});

        if(!user){
            return res.send("User not found");
        }

        const match=await bcrypt.compare(password,user.password);

        if(!match){
            return res.send("Wrong Password");
        }

        req.session.user=user;

        res.redirect("/home.html");

    }catch(err){
        console.log(err);
        res.send("Login Failed");
    }
});

app.get("/logout",(req,res)=>{
    req.session.destroy(()=>{
        res.redirect("/");
    });
});

app.post("/createpost",upload.single("image"),async(req,res)=>{

    if(!req.session.user){
        return res.redirect("/");
    }

    await Post.create({
        username:req.session.user.name,
        caption:req.body.caption,
        image:req.file ? req.file.filename : "",
        likes:0,
        comments:[]
    });

    res.redirect("/home.html");
});

app.listen(5000,()=>{
    console.log("Server running on http://localhost:5000");
});