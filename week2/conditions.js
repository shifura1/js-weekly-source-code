/*program control/ program logic

1 Multiple control structures
-conditions/decision making
-loops/repetition/iteration
-control transfer
*/

/*conditions or decision making
if
if else
if else if else
switch
ternery operator*/

/*if statements
if(condition){
    statement
}

//if else
if(condition){
statement
}else{

}

//if else if else
if(condition){

}else if {
 statatement   
}else {
statement
}*/


let num1 = 50;
if(num1 > 0){
    console.log(`${num1} is a positive number`)
} 

 let weather = "rainy";
 if(weather==="Rainy"){
    console.log(`you need to carry an umbrella`)
 }else if(weather==="cloudy"){
    console.log(`you need a jacket`)
 }else {
   console.log(`move out freely`)
 }//Remember to carry an umbrella

 //switch syntax
 /*switch(){
    casel:
    //statement
    break
    case2:
    break
    //statement
    case3:
    //statement
    break
    case4:
    break
    //statement
    break 
   // default
    //statement
 }*/

 //Ternery
 let isMarried = true;
 isMarried
 ? Console.log(`He's off the market`)
 : console.log(`He's available` )
 