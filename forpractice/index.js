import express from 'express'
import mongoose from 'mongoose'
import { data } from './modules/forpractice.js'

const port = 3000
const app = express()

const con = mongoose.connect("mongodb://localhost:27017/forpractice")

app.get("/",(req,res)=>{
    const c = new data({name:"abhi",id:15,salary:120000})
    c.save()
    res.send(`<h1>Data Inserted...!</h1>`)
})

app.get("/read",async(req,res)=>{
    const r =await data.findOne({})
    res.send(`<h1>Name : ${r.name} || Id  : ${r.id} || Salary : ${r.salary}</h1>`)
})

app.get("/update",async(req,res)=>{
    const u = await data.updateOne({id:15},{$set:{name:"dip"}})
    res.send("<h1>Updated Result...!</h1>")
})

app.get("/delete",async(req,res)=>{
    const d = await data.deleteOne({id:15})
    res.send("<h1>Record Deleted...!</h1>")
})

app.listen(port,()=>{
    console.log(`port is : ${port}`)
})