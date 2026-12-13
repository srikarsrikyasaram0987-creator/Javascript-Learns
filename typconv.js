//Implicit conversion
console.log("-----------Implicit Conversion----------");
let a="12";
let b=10;
console.log(a+b);

//string - num
console.log("25"-10);

//boolean + num
console.log(true+5);
console.log(false+5);

//null + num
console.log(null+10);
console.log(null-10);

//undefined + num
console.log(undefined+3);

//str + boolean
console.log("sri"+true);

//array + array
console.log([1,2,3]+[1,1,1]);

//obj + num
let obj={valueOf(){return 20;}};
console.log(obj+5);
console.log("\n")


//Explicit conv
console.log("-----------Exlicit Conversion----------");

//conv to num
console.log(Number("256"));
console.log(Number("123456abcd"));
console.log(Number(true));
console.log(Number(false));
console.log(Number(""));
 
console.log(parseInt("123sri"));
console.log(parseInt("234.001"));
console.log(parseInt(true));
console.log(+true);