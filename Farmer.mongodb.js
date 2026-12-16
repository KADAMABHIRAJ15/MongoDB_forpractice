use("Farmer");
db.createCollection("farmer_data");
// db.farmer_data.insertMany([
//     {id:1,name:'xyz',address:'pune'},
//     {id:2,name:'abc',address:'satara'},
//     {id:3,name:'vip',address:'mumbai'},
//     {id:4,name:'ipl',address:'kolhapue'}
// ]);

// db.farmer_data.find({id:1});
// db.farmer_data.deleteMany({id:1})
// db.farmer_data.insertMany([
//     {id:1,name:'xyz',address:'pune'},
//     {id:2,name:'abc',address:'satara'}
// ])
db.farmer_data.updateOne({id:1},{$set:{address:"satara"}})
db.farmer_data.find()