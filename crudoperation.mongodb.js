//CRUD operation
use('cruddatabase');
//CREATE
db.createCollection('cruddata');
//INSERT ONE
// db.cruddata.insertOne({
//     id:1,
//     name:"xyz"
// });
//INSERT MANY
// db.cruddata.insertMany([
//   { "id": 1, "name": "Amit", "city": "Pune", "age": 21 },
//   { "id": 2, "name": "Rahul", "city": "Mumbai", "age": 22 },
//   { "id": 3, "name": "Sneha", "city": "Nagpur", "age": 20 },
//   { "id": 4, "name": "Priya", "city": "Nashik", "age": 23 },
//   { "id": 5, "name": "Rohan", "city": "Solapur", "age": 24 },
//   { "id": 6, "name": "Neha", "city": "Kolhapur", "age": 21 },
//   { "id": 7, "name": "Vikas", "city": "Aurangabad", "age": 25 },
//   { "id": 8, "name": "Pooja", "city": "Thane", "age": 22 },
//   { "id": 9, "name": "Kiran", "city": "Satara", "age": 23 },
//   { "id": 10, "name": "Anjali", "city": "Sangli", "age": 20 }
// ]);

//READ
// let a =db.cruddata.find({age:22});
// console.log(a);

// let b = db.cruddata.findOne({age:21});
// console.log(b);

//UPDATE
//db.cruddata.updateOne({age:20},{$set:{age:21}});
// let c = db.cruddata.updateMany({age:20},{$set:{city:"baramati"}});
// console.log(c);

//DELETE
// let d = db.cruddata.deleteMany({city:'Solapur'});
// console.log(d)

//push in array
//db.cruddata.updateOne({'age':20},{$push:{tags:'add'}});

let e = db.cruddata.find();
console.log(e);