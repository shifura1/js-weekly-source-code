//The purpose of an object is to store info of one thing  it answers what is it
//The purpose of an array/ list is to store many things. it answers how many are thy
//T he purpose of a function is to perform an action.it answers the question should we do this

let customer = {
    name: "John Segawa",
    carNumber : "UAB 274 F",
    phoneNumber: "0775874658"
}
let customers = [{
    name: "John Segawa",
    carNumber: "UAB 274 F",
    phoneNumber: "0775874658"
},
{
 name: "sebwami",
    carNumber: "UAB 274 F",
    phoneNumber: "0775874658"
},
{
     name: "Abaasa Shallot",
    carNumber: "UAc 137 F",
    phoneNumber: "0726369858"
}
]
let javascriptclass = ["Shifra", "Hazel", "Blessing", "Derrick"]
let EastAfricanCountries = ["Uganda", "Kenya", "tz"]
let numbers = [1, 2, 3]
let frontEndTechnologies =["java", "css", "html", "paython"]

let rectangle ={
    length: 10,
    width:5
}
let person ={
    firstName:"paul",
    otherName:"john",
    age:25,
    isMarried: false,
    skills: ["HTML","CSS","Javascript", "Paython"]
}
function takeAttendance(){
     console.log("attadence taken")
}
function assignTechnician(){
    console.log("technician assigned")
}
function servicingCar(){
    console.log("car serviced")
}
function startCar(){
    console.log("vroom")
}
function stopCar(){
    console.log("skrrrr")
}
function calculateBill(serviceCost, labourCharge){
    return serviceCost + labourCharge
}


let car = {
    brand:"t0yota",
    model:"premio",
    numberPlate: "UAA 5678 H",
    startEngine(){
        console.log("vroom")/*method*/
    }
 
}