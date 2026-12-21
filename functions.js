//function Declaration
function carBook(suv,adaslevel){
    console.log("Suv car:"+suv);
    console.log("Level:"+adaslevel);
    let message="your car"+suv+ "and" +adaslevel+ " level adas has been booked";
    return message
}
let book1=carBook("Tharroxx",4);
console.log(book1);

let book2=carBook("Beleno",3);
console.log(book2);


//function Expression
let greet=function(item,price,qty){
    console.log("Item:",item);
    console.log("Price:",price);
    console.log("Qty:",qty);
    let tot=price*qty;
    let message="your"+item+ "with" +qty+ "price is: $"+tot;
    return message;
}
let o1=greet("biryani",120,3);
console.log(o1);
let o2=greet("fried rice",100,4);
console.log(o2);
let o3=greet("shawarma",80,2);
console.log(o3);


//Arrow functions
let generatebill=(item,price,qty)=>{
    console.log("Item:",item);
    console.log("Price:",price);
    console.log("Qty:",qty);
    let tot=price*qty;
    let message=`your ${item} with ${qty} price is ${tot}`;
    return message;
}
let o11=generatebill("biryani",140,3);
console.log(o1);
let o22=generatebill("fried rice",160,4);
console.log(o2);
let o33=generatebill("shawarma",110,2);
console.log(o3);