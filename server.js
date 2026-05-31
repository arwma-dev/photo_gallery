// modules
const mongoose = require("mongoose");
const express = require("express");
const cors=require("cors")

// create server
const app = express();

// middlewares
app.use(express.json());
app.use(cors());

// database connection
mongoose.connect("mongodb://localhost:27017/photos")
  .then(() => console.log("MongoDB Connected"))
  .catch(err => console.log(err));


// schema
const imageSchema = new mongoose.Schema({
    url: {
      type: String,
      required: true
    }
  });


// Model
const Image = mongoose.model("Image", imageSchema);


// GET
app.get("/photos", async (req, res) => {

    const photos = await Image.find();
    res.json(photos);

  });


// POST
app.post("/url",async(req,res)=>{

const photos =await Image.create({
   
    url: req.body.url
});

res.sendStatus(204);

})

// server running
app.listen(3000, () => {
    console.log("Server running on http://localhost:3000");
});