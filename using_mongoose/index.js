import express from 'express'
import { data } from './modules/main.js'
import mongoose from 'mongoose'

const app = express()
const port = 3001
const conn = mongoose.connect("mongodb://localhost:27017/forpractice_data")

app.get("/",(req,res)=>{
    res.send("<h1>This is the MongoDB practice file</h1>")
})

app.get("/create",(req,res)=>{
    const c = new data({name:"abhi",id:15,salary:10000000})
    c.save()
    res.send("<h1>Data is Created...!</h1>")
})

app.get("/read",async(req,res)=>{
    const r = await data.findOne({})
    res.send(`<h1>Data is: ${r.name} ${r.id} ${r.salary}</h1>`)
})

app.get("/delete",async(req,res)=>{
    const d = await data.deleteOne({id:15})
    res.send("<h1>Data is Deleted...!</h1>")
})

app.get("/update",async(req,res)=>{
    const u = await data.updateOne({id:15},{$set:{name : "dip"}})
    res.send("<h1>Data is updated...!</h1>")
})

app.listen(port,()=>{
    console.log(`port:${port}`)
})