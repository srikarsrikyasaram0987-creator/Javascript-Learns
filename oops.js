class car{
    constructor(brand){
        this.brand=brand;
    }
    start(){
        console.log(this.brand, "is starting");
    }
}
let myCar=new car("Thar roxx");
myCar.start(); 

//Encapsulation
class students{
    constructor(name,marks){
        this.name=name;
        let privateMarks=marks;
        this.getMarks=function(){
            return privateMarks;
        };
        this.setMarks=function(value){
            if(value>=0 && value<=100){
                privateMarks=value;
            }else{
                console.log("Invalid Marks");
            }
        }
    }
}
let s1=new students("srikar",91);
console.log(s1.name);
console.log(s1.getMarks());
s1.setMarks(97);
console.log(s1.getMarks());

//Abstraction
class bank{
    deposite(amount){
        console.log("Deposting your money....");
    }
    withdraw(amount){
        console.log("Withdrawl your money.....");
    }
}
let user=new bank();
user.deposite(1000);
user.withdraw(300);

//inheritance
class Animal{               //parent class
    eat(){
        console.log("Eating.......");
    }
    sleep(){
        console.log("Sleeping.......");
    }
}
class Dog extends Animal{
    bark(){
        console.log("My dog is barking.......")
    }

}
let mydog=new Dog();
mydog.sleep();
mydog.eat();
mydog.bark();

//polymorphism
class Animal1{               //parent class
    eat(){
        console.log("Eating.......");
    }
}
class Dog extends Animal1{
    eat(){
        console.log("My dog is eating.......")
    }

}
class cat extends Animal1{
    eat(){
        console.log("My cat is eating.......")
    }

}
let a=new Animal1();
let d= new Dog();
let c=new cat();
a.eat();
d.eat();
c.eat();

//static
class math{
    static add(a,b){
        return a+b;
    }
}
console.log(math.add(10,20));