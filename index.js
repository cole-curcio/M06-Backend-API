const express = require("express")
const cors = require("cors")
const song = require("./models/song")

const app = express()
app.use(cors())

app.use(express.json())

const router = express()
express.Router()

router.get("/songs", async(req,res) =>{
    try{
        const songs = await Song.find({})
        res.send(songs)
        console.log(songs)
    }
    catch (err){
        console.log(err)
    }
})

router.get("/songs/:id", async(req,res) =>{
    try{
        const song = await song.findById(req.params.id)
        res.json(song)
    }
    catch(err){
        res.status(400).send(err)
    }
});

router.post("/songs", async function(req,res) {
    try {
        const song = new Song(req.body);
        await song.save();
        res.status(201).json(song);
    }
    catch (err) {
        res.status(400).send(err.message);
    }
});

router.delete("/delete/:id", async(req,res) =>{
    try{
        const result = await Song.deleteOne({_id: req.params.id})
        if (ReadableStreamDefaultController.deletedCount === 0){
            res.sendStatus(400)
        }
        else{
            res.sendStatus(204)
        }
    }
    catch(err){
        res.status(400).send(err)
    }
})

router.put("/songs:id", async(req,res) =>{
    try{
        const song = req.body
        await Song.updateOne({_id: req.params.id}, song)
        res.sendStatus(204)
    }
    catch(err){
        res.status(400).send(err)
    }
})

app.use("/api", router)

const PORT = process.env.PORT || 3000

app.listen(PORT, () =>{
    console.log("Listening")
})