const express=require("express");
const mongoose=require("mongoose");
const cors=require("cors");
const bcrypt = require("bcrypt");
require("dotenv").config();

const app=express();
app.use(express.json());
app.use(cors());

mongoose.connect(process.env.MONGODB_URI).then(()=>console.log("MONGO DB connected")).catch((err)=>console.log(err));

const MoviesSchema = new mongoose.Schema({
        name:String,
        video:String,
        desc:String,
        cast:String,
        genre:String,
        cover:String,
        poster:String,
        year:String,
        rating:String,
});

const UserSchema = new mongoose.Schema({
    username:String,
    email:String,
    password:String,
});

const MovieModel = mongoose.model("movies",MoviesSchema);
const UserModel = mongoose.model("users",UserSchema);

app.post("/login",async(req,res)=>{
    try {
        const {email,password} = req.body;
        const user = await UserModel.findOne({email});
        if(!user){
            return res.status(404).json({message:"User not found"});
        }
        const match=await bcrypt.compare(password,user.password);
        if (!match){
            return res.status(401).json({message:"Incorrect passworde"});
        }
        res.json({message:"Login Succesful"});
    } catch (error) {
        res.status(500).json(error);
    }
});

app.post("/signup",async(req,res)=>{
    try {
        const {email,password,username}=req.body;
        const hashPass = await bcrypt.hash(password,10);
        const user = new UserModel({
            username:username,
            email:email,
            password:hashPass
        });
        await user.save();
        res.json({message:"User added"});
    } catch (error) {
        res.status(500).json(error);
    }
})

app.get('/movies',async(req,res)=>{
    try {
        const movie_ind=await MovieModel.find();
        res.json(movie_ind);
    } catch (error) {
        
    }
})

app.get('/movies/:id', async (req, res) => {
    try {
        const movie = await MovieModel.findById(req.params.id);
        if (!movie) {
            return res.status(404).json({ message: "Movie not found" });
        }
        res.json(movie);
    } catch (error) {
        res.status(500).json(error);
    }
});

app.get("/test",(req,res) => {
    console.log("Test OK");
    res.send("Test OK");
})


app.listen(5000,() => {
    console.log("Port running at 5000");
})