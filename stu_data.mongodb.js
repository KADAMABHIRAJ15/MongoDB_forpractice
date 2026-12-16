use("student");
db.createCollection("stu_data");
// db.stu_data.insertMany([
//     {stu_id:1,stu_name:'xyz',stu_rollno:2001},
//     {stu_id:2,stu_name:'abc',stu_rollno:2002},
//     {stu_id:3,stu_name:'vip',stu_rollno:2003},
//     {stu_id:4,stu_name:'ipl',stu_rollno:2004}
// ]);

//db.stu_data.find({stu_name:'vip'});
//db.stu_data.updateOne({stu_id:4},{$set:{stu_rollno:2005}});
//db.stu_data.insertOne({stu_id:5,stu_name:'xcx',stu_rollno:2455});
db.stu_data.deleteOne({stu_id:5})
db.stu_data.find({})
