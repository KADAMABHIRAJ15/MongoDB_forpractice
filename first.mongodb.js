use('firstdatabase');
db.getCollection('courses').insertMany([
    {'course_id':1,'course_name':'c','course_price':2000},
    {'course_id':2,'course_name':'cpp','course_price':2000},
    {'course_id':3,'course_name':'java','course_price':2000},
    {'course_id':4,'course_name':'python','course_price':2000},
    {'course_id':5,'course_name':'javascript','course_price':2000},
]);
console.log(`done inseting the courses data`)