//Encapsulation
let age = 30;
let isMale = true;
let name = "John";

let person = {
    age: 30,
    isMale: true,
    name: "John",
    greet: function() {
        console.log(`Hello, my name is ${this.name}`);
    }
}
person.greet(); // Output: Hello, my name is John

//inheritance
function Person(name, age, isMale){
this.name=name;
this.age=age;
this.isMale=isMale;
this.greet=function(){
    console.log(`Hello, my name is ${this.name}`);
}
}
let Jashua = new Person("Mwesigwa", 50, true);
let Harriet = new Person("Harriet", 45, false);
let Omara = new Person("Emama", 35, false);
let Jonathan = new Person("Jonathan", 40, true);


class Person2 {
    constructor(name, age, isMale){
this.name=name;
this.age=age;
this.isMale=isMale;
    }
greet=function(){
    console.log(`Hello, my name is ${this.name}`);
}
}
