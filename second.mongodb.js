//const { use } = require("react");

use('seconddatabase');
// db.getCollection('emp').insertMany([
//     {'emp_id':1,'emp_name':'xyz','emp_salary':10000},
//     {'emp_id':2,'emp_name':'abc','emp_salary':10000},
//     {'emp_id':3,'emp_name':'def','emp_salary':10000},
//     {'emp_id':4,'emp_name':'ghi','emp_salary':10000},
//     {'emp_id':5,'emp_name':'vip','emp_salary':10000},
//     {'emp_id':6,'emp_name':'ipl','emp_salary':10000}
// ]);
let a = db.emp.deleteOne({'emp_id':6});
console.log(`data deleted:${a}...!`);

// let b = db.emp.find();
// console.log(b);

let c = db.emp.find({'emp_id':5});
console.log(c);