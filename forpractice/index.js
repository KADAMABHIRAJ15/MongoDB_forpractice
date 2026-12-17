import express from 'express'
import mongoose from 'mongoose'
import { data } from './modules/forpracticeschema.js'
const port = 3001
const app = express()

const conn = mongoose.connect("mongodb://localhost:27017/forpractice")
.then(()=>{console.log("MongoDB Connected...!")})
.catch((err)=>{console.log(err)})

app.get("/create",async(req,res)=>{
    try{
        const c = await data.insertMany([
            {name:"Abhiraj",salary:100000},
            {name:"Dipraj",salary:200000},
            {name:"vishal",salary:300000},
            {name:"samgram",salary:400000}
        ])
        res.send(`<h2>Insert All Records</h2>`)
    }catch(err){
        console.log(err)
        res.send("err insert data")
    }
})

app.get("/read",async(req,res)=>{
    try{
        const r = await data.find({})
        const o = r.map((row)=>{
            return `<div>
            <h1>All Employee Records</h1>
            <h2>Name : ${row.name}</h2>
            <h3>Salary : ${row.salary}</h3>
            </div>`
        }).join("")
        res.send(o)

    }catch(err){
        console.log(err)
        res.send("Can not Read Data")
    }
})

app.get("/update",async(req,res)=>{
    try{
        const u = await data.updateOne({name:"Abhiraj"},{$set:{salary:1500000}})
        res.send(`<h1>Updata data</h1>`)
    }catch(err){
        console.log(err)
        res.send("Not Found Data to update")
    }
})

app.get("/delete",async(req,res)=>{
    try{
        const d = await data.deleteOne({name:"Abhiraj"})
        res.send(`<h1>Delete Data</h1>`)
    }catch(err){
        console.log(err)
        res.send("Data not found to Delete")
    }
})

app.listen(port,()=>{
    console.log(`port is : ${port}`)
})



// import express from 'express';
// import mongoose from 'mongoose';
// import { data } from './modules/forpracticeschema.js';

// const port = 3001;
// const app = express();

// // Middleware
// app.use(express.json());

// // MongoDB Connection
// mongoose.connect("mongodb://localhost:27017/forpractice")
//     .then(() => console.log("MongoDB Connected...!"))
//     .catch(err => console.log(err));


// // 1. POST - Insert New Employee
// app.post("/employees", async (req, res) => {
//     try {
//         const { name, salary } = req.body;

//         const c = await data.create({
//             name,
//             salary
//         });

//         res.status(201).json({
//             message: "Employee Created Successfully",
//             result: c
//         });

//     } catch (err) {
//         console.log(err);
//         res.status(500).json({ message: "Error Inserting Data" });
//     }
// });


// // 2. GET - Read All Employees
// app.get("/employees", async (req, res) => {
//     try {
//         const r = await data.find({});

//         res.status(200).json({
//             message: "All Employee Records",
//             result: r
//         });

//     } catch (err) {
//         console.log(err);
//         res.status(500).json({ message: "Cannot Read Data" });
//     }
// });


// // GET - Read Employee By ID
// app.get("/employees/:id", async (req, res) => {
//     try {
//         const r = await data.findById(req.params.id);

//         if (!r) {
//             return res.status(404).json({
//                 message: "Employee Not Found"
//             });
//         }

//         res.status(200).json(r);

//     } catch (err) {
//         res.status(400).json({ message: "Invalid Employee ID" });
//     }
// });


// // 3. PUT - Replace Complete Employee Data
// app.put("/employees/:id", async (req, res) => {
//     try {
//         const { name, salary } = req.body;

//         const u = await data.replaceOne(
//             { _id: req.params.id },
//             { name, salary }
//         );

//         if (u.matchedCount === 0) {
//             return res.status(404).json({
//                 message: "Employee Not Found"
//             });
//         }

//         res.status(200).json({
//             message: "Employee Replaced Successfully"
//         });

//     } catch (err) {
//         console.log(err);
//         res.status(400).json({ message: "Error Updating Data" });
//     }
// });


// // 4. PATCH - Update Specific Fields
// app.patch("/employees/:id", async (req, res) => {
//     try {
//         const u = await data.updateOne(
//             { _id: req.params.id },
//             { $set: req.body }
//         );

//         if (u.matchedCount === 0) {
//             return res.status(404).json({
//                 message: "Employee Not Found"
//             });
//         }

//         res.status(200).json({
//             message: "Employee Updated Successfully",
//             modifiedCount: u.modifiedCount
//         });

//     } catch (err) {
//         console.log(err);
//         res.status(400).json({ message: "Error Updating Data" });
//     }
// });


// // 5. DELETE - Delete Employee
// app.delete("/employees/:id", async (req, res) => {
//     try {
//         const d = await data.deleteOne({
//             _id: req.params.id
//         });

//         if (d.deletedCount === 0) {
//             return res.status(404).json({
//                 message: "Employee Not Found"
//             });
//         }

//         res.status(200).json({
//             message: "Employee Deleted Successfully"
//         });

//     } catch (err) {
//         console.log(err);
//         res.status(400).json({ message: "Error Deleting Data" });
//     }
// });


// // Server
// app.listen(port, () => {
//     console.log(`Server running on port: ${port}`);
// });
