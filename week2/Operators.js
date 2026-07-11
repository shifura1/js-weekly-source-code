/*BODMAS(Operators)
These help us perform functions on the primitive data types */
// Total cost of alignment wheel
//Operators
//Arithmetic Operators
/*Addition(+)*/
//subtraction(-)
//Division(/)
//multiplication(*)
//modulus(%)

let labourcharge = 20000;
let costOfWheelAlignment =30000;
let totalcost=labourcharge + costOfWheelAlignment;
console.log(totalcost);

let num1 = 60;
let num2 =50;
let sum = num1 + num2;
let difference= num1-num2;
// let product = num1 * num2;
// let quotient = num1 / num2;
// let modulus = num1 % num2;
// let exponential = num1 ** num2;

// console.log(sum, difference, product,quotient, modulus, exponential);

/*const PI = 3.14;
let radius = 100;
let areaOfCircle = PI * radius * radius;
console.log(areaOfCircle);*/ 

/* Assignment Operaters
= */
x = y;   // = is assigning y to x not comparing them
let x = x + y;
x += y;
let x = x - y;
x -= y;
let x = x * y;
let x = x / y;
let x = x % y;
let x = x ** y;
let totalcost = 0;
let totalcost = totalcost + 30000;
totalcost += 30000;

let firstName = "Ankunda";
let secondName = "Shifura";
let fullName = first + ""+ secondName;
console.log(fullName);

/*Comparison Operators
== loosely equal
===strictly equal
> greater than
< less than
!= not equal
>= greater or equal
<= less or equal
*/

let x=5;
let y="5";
console.log(x==y)
// x==y; //==is comparing the values of x and y but not their datatypes


/* Logical Operators
and (&&), or (||), not(!)
*/
let check = 5 < 10 && 10 < password1;
console.log(check);
let amountPaid = 50000;
let total = 50000;
if(amountPaid>= total) {
   console.log("payment complete")
}
let password1 = 543;
let password2 = 366;
console.log(password1 === password2);
console.log(password1 != password2);
console.log(z <= x);
console.log (x >= y);

let num1 = 20;
let num2=30;
console.log(num1 === num2);
console.log(num1 != num2);
console.log(num1 <= num2);
console.log(num1 >= num2);

/*Logical operators
and (&&), or(||), not(!) */
let check = 5 < 10 && 10 < password1;
console.log(check);

let amountPaid = 50000;
let total = 50000;
if(amountPaid >= total){
    console.log("Payment Complete");
};

const labourCharge = 20000;
if(labourCharge != 20000){
    console.log('Payment Incomplete');
} else {
    console.log('Payment Complete');
}

let userName = "Admin";
let password = "1234";
if(userName ==="Admin"&& password === "1234");{
    console.log("Welcome, Administration")
}
let count = 0;
console.log(--count )
//console.log(++count);
console.log(count);

let carServiced = 5;
carServiced++;
carserviced = carServiced+1;
carServiced+= 1;
console.log(carServiced)

let carServiced = 1;
carServiced +=1;
console.log(carServiced);
