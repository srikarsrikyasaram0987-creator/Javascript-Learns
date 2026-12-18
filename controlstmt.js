//if stmts
let age=20;
if(age>=18){
    console.log("you are Eligible:",age);
}


//if-else stmt
let marks=29;
if (marks>=35){
    console.log('you are passed');
} else{
    console.log("youre failed");
}


//if-else ladder
let score=87;
if(score>=90){
    console.log("A grade");
}
else if(score>=75){
    console.log("B grade");
}
else if(score>=60){
    console.log("C grade");
} else{
    console.log("failed");
}


//switch
let day=2;
switch(day){
    case 1:
        console.log("Monday");
        break;
    case 2:
        console.log("Tuesday");
        break;
    case 3:
        console.log("wednesday");
        break;
    default:
        console.log("Invalid day");          
}



//Looping stmts
for(let i=1;i<=7;i++){
    console.log("Number:",i);
}


//while loop
let s=2;
while(s<=20){
    console.log("Even: ",s);
    s+=2;
}


//do while
let x=2;
do{
    console.log("option:",x);
    x+=3;
}while(x<=24);


//for in loop
let student={
    name:"sri",
    age:21,
    city:"hyd"
};
for(let key in student){
    console.log(key+":",student[key]);
}


//for of loop
let mobiles=['iphone','samsung','realme','pixel','iQ']
for(let mobile of mobiles){
    console.log(mobiles);
}


//jump stmts
for(i=1;i<=8;i++){
    if(i===6){
        console.log("Point breaked:",i);
        break;
    }
    console.log("point:",i);
}

//continue
for(k=1;k<=8;k++){
    if(k===6){
        console.log("skipped:6");
            continue;
    }
    console.log("point:",k);
}


//return
function add(a,b){
    return a+b;
}
let result=add(10,20);
console.log(result);