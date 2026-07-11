/*what is Asynchronous mean?
 do not happen at the same time
*/
let customer = {
    cusomerName: "Ankunda shifra",
    customerId: 1,
    phoneNumber: "0775779233",
    
} 

// let jsonstring = JSON.stringify(customer);
// console.log(jsonstring);

// let json = '{ "customerName": "Ankunda shifra "}';

// let customer = JSON.parse(json);
// console.log(customer.customerName);

console.log("start");
console.log("loading...");
setTimeout(function(){
    console.log("loading...");
}, 3000);
console.log("end");

//we use fetch to access data frm API or a server,it is an asynchronus
//its always fetch then urls of your choice in the brackets.
//let response= await fetch('https://jsonplaceholder.typicode.com/todos/1')

fetch('data.json')
.then(function(response){
//it deals with turning the json to a js object
return response.json();//.jason is similar to JSON.parse() it turns the json to a js object
}).then(function(data){
//deals with the data that is returned from the API
console.log("data loaded:", data)
displayServices(data.services);
})
.catch(function(){
    console.error('Error fetching data:', error)
})

function displayServices(services){
  
  const serviceList = document.getElementById('service-list');

  services.forEach(function(service){
    console.log(service.name)
    let listItem= document.createElement('li');
    listItem.textContent = service.name + "labour cost:" + service.labourCharges
    serviceList.appendChild(listItem);
  })
}
function displayTechnician(technician){
  
  const technicianList = document.getElementById('technician-list');

  technicians.forEach(function(technician){
    console.log(technician.name)
    let listItem2= document.createElementBy('li');
    listItem2.textContent = technician.name + "specialization:" + technicians.specialization
    technicianList.appendChild(listItem2);
  })
}
function displayCars(cars){
  
  const carList = document.getElementById('car-list');

  cars.forEach(function(car){
    console.log(car.name)
    let listItem3= document.createElementBy('li');
    listItem3.textContent = car.plate + " - " + car.owner
    carList.appendChild(listItem3);
  })
}

function displayServices(services){
  
  const serviceList = document.getElementById('service-list');

  services.forEach(function(service){
    console.log(service.name)
    let listItem= document.createElementBy('li');
    listItem.classList = service.name + "labour cost:" + services.labourCharges
    serviceList.appendChild(listItem);
  })
}
function displayTechnicians(technicians){
  
  const technicianList = document.getElementById('technician-list');

  technicians.forEach(function(technician){
    console.log(technician.name)
    let listItem2= document.createElementBy('li');
    listItem2.classList = technician.name + "specialization:" + technicians.specialization
    technicianList.appendChild(listItem2);
  })
}
function displayCars(cars){
  
  const carList = document.getElementById('car-list');

  cars.forEach(function(car){
    console.log(car.name)
    let listItem3= document.createElementBy('li');
    listItem3.classList = car.plate + " - " + car.owner
    carList.appendChild(listItem3);
  })
}