import express from "express"
import cors from "cors"

const app = express()

app.use(cors())

app.get("/test",(req,res)=>{
    res.status(200).json({status : "connected"})
})

app.listen(5000 , ()=>{
    console.log("Server Stated at 5000")
})