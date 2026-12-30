// //Data types
// //string
// {
//     "name":"srikar",
//     "Email":"srikar@"
// }


// //number
// {
//     "age":25,
//     "Marks":30,
//     "Rno":45
// }


// //boolean
// {
//     "isActive":true,
//     "isStudent":false
// }


// //null
// {
//     "middleName":null
// }


// //arrays
// {
//     "vechicle":["car","bus","auto","bike"],
//     "Score":[201,177,132,127,111,236]
// }


// //objects
// {
//     "Student"{
//         "name":"sri",
//         "Rno":25,
//         "Marks":99
//     }
// }


//convert JSON to JSobject
const jsonData=`{
        "name":"sri",
        "Rno":25,
        "Marks":99   
}`;
const jsObject=JSON.parse(jsonData);
console.log(jsObject);
console.log(jsObject.name);


//object to JSON
const student={
        name1:"sri",
        Rno1:25,
        Marks1:99   
};
const jsData=JSON.stringify(student);
console.log(jsData);
console.log(student.name1);