//creating arrays
let marks=[10,20,30,40,50];
let marks1=new Array(10,20,30);


//accessing arrays
let sub=['telugu','maths','hindi','social'];
console.log(sub[2]);
console.log(sub[0]);


//changing arrays
let sub1=['telugu','maths','hindi','social'];
sub1[3]='physics';
console.log(sub1);


//Arrays length
let items=['pen','pencil','book','eraser'];
console.log(items.length);


//arrays operations
//push
let items1=['pen','pencil','book','eraser'];
items1.push("Sharpner");
console.log(items1);

//pop
let items2=['pen','pencil','book','eraser'];
items2.pop();
console.log(items2);

//unshift
let names=['sri','ram','siri','meta'];
names.unshift("Gemini");
console.log(names);

//shift
let names1=['sri','ram','siri','meta'];
names1.shift();
console.log(names1);


//searching methods
let mobiles=['iphone','samsung','motorola','realme','iQ'];
let index=mobiles.indexOf('iQ');
console.log(index);

let mobiles1=['iphone','samsung','motorola','realme','iQ'];
console.log(mobiles1.includes("realme"));


//for loop
let num=[1,2,3,4];
for(i=0;i<num.length;i++){
    console.log(num[i]);
}

//for of
let num1=[1,2,3,4];
for(let nums of num1){
    console.log(nums);
}

//modern methods
//map
let numbers1=[1,2,3];
let double=numbers1.map(n=> n*2);
console.log(double);

//filter
let ages1=[1,2,3,25,19,4,32];
let adult=ages1.filter(n=> n>=18);
console.log(adult);

//reduce
let numbers2=[10,20,30,40];
let total=numbers2.reduce((acc,curr)=>{
    return acc+curr;
},0);
console.log(total);