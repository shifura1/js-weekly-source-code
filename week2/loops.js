    //for(initiolization,condition, increment/decrement){
//the statement runs here
//}

/* the all use boolean because they want to bring logic to the code
conditions decides if something is to occur and loops it decides how many times it should occur*/

for(let car=1; car<=5; car++ ){
    console.log("car has passed")
}
/*console.log("car has passed")
console.log("car has passed")
console.log("car has passed")
console.log("car has passed")
console.log("car has passed")*/

for(let num=1; num<=5; num++){
    console.log(num);
}
for(let num=5; num>=1; num--){
    console.log(num);
}
//multiplication table
for(num=0; num<=12; num++){
    console.log(`${num}*${num}=${num*num}`);
}
/*0*0=0
1*1=1
2*2=4
3*3=9
4*4=12
5*5=25
6*6=36*/
let worldCupGroupA= [`South Africa`,`South Korea`,`Mexico`,`Czech`];
//this is a list of countries in worldcu grp A
let capitalizedGroup=[];//this is an empty array of capitalized naton

for(let nation=0; nation<worldCupGroupA.length; nation++){
    capitalizedGroup.push(worldCupGroupA[nation].toUpperCase)
}
console.log(capitalizedGroup); 