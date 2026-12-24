let student={
    name:'sri',
    age:21,
    city:'hyd'
};
console.log(student);

let student1={
    name1:'sri',
    age1:21,
    city1:'hyd'
};
console.log(student1.name1);   //Dot notation
console.log(student1['age1']);  //Bracket notation


//updating
let cars={
    name:'i20',
    model:2021,
    power:'petrol'
};
cars.name='tharroxx';
cars.power='diesel';
console.log(cars);


//Adding new property(key-value)
let cars2={
    name2:'i20',
    model2:2021,
    power2:'petrol'
};
cars2.range='21km';
cars2.price='12.5L';
console.log(cars2);


//delete property
let cars3={
    name3:'i20',
    model3:2021,
    power3:'petrol'
};
delete cars3.power3;
console.log(cars3);

//array of objects
let colors=[
    {fav:'violet',tone:'high',range:20},    //index 0
    {fav:'blue',tone:'moderate',range:35},  //index 1
    {fav:'orange',tone:'low',range:28},     //index 2
    {fav:'black',tone:'mid',range:12},      //index 3
];
console.log(colors);
console.log(colors[2]);
console.log(colors[0].tone);    //accessing value

//for loop
//array of objects
let colors1=[
    {faav:'violet',toone:'high',raange:20},    //index 0
    {faav:'blue',toone:'moderate',raange:35},  //index 1
    {faav:'orange',toone:'low',raange:28},     //index 2
    {faav:'black',toone:'mid',raange:12},      //index 3
];
for(i=0;i<colors1.length;i++){
    console.log(colors1[i].faav);
}


//object methods
let students={
    names:'sri',
    ages:21,
    citys:'hyd',
    greet:function() {
        console.log("This is " +this.names);
    }
};
students.greet();

//this keyword
let thing={
    accessorie:"mouse",
    click(){
        console.log("You clicked "+ this.accessorie);
    }
};
thing.click();

//built in object methods
//object.keys()
let user1={password:1234,mail:"sri@",num:345898765};
console.log(Object.keys(user1));

//object.values()
let user2={password2:1234,mail2:"sri@",num2:345898765};
console.log(Object.values(user2));

//object.entries()
let user3={password3:1234,mail3:"sri@",num3:345898765};
console.log(Object.entries(user3));

//object.assign()
let a={x :1};
let b={y :2};
let merged=Object.assign({ },a ,b);
console.log(merged);