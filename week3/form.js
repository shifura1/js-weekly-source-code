 //selecting the form
const loginForm= document.getElementById("login-form");
const tableBody = document.getElementById("#dataTable tbody")

//message paragraph
const mesage= document.getElementById("Message")
const rawHTML= document.getElementById("rawHTML")
//let userEmail= "shifra.ankunda@gmail.com"
//let cleanEmail = userEmail.trim() 
//console.log(cleanEmail);
const emailRegex = /^[^\s@]+@[^\s@]+.[^\s@]+$/ 
const phoneRegex = /^(\+256|0)?(7[0-9]{2}|(39|41)[0-9])([0-9]{6})$/
const vehicleNumberRegex=/^U[A-Z]{2}\s\d{3}[A-Z]$/
const inputNameRegex= /^[A-Z][a-z]*$/
//listens for the form submission
loginForm.addEventListener("submit", function(event){
   
    event.preventDefault()//stop page refresh
    //we are getting input values
    const inputName = document.getElementById("inputName").Value.trim()
    const inputemail=document.getElementById("inputemail").Value.trim()
    const vehiclenumber= document.getElementById("vehicleNumber").value.trim()
    const phoneNumber= document. getElementById("phoneNumber").valu.trim()

    //validation
    if(inputName ===""){
        Message.textContent = "customer name required";
        message.className = "text-danger"
        return;
    }
    if(inputEmail === ""){
        message.textContent = "customer Email requird";
        message.className = "text-danger"
        return;
    }
if(vehicleNumber ===""){
        Message.textContent = "vehicle number required";
        message.className = "text-danger"
        return;
    }
    if(phoneNumber === ""){
        message.textContent = "phone number requird";
        message.className = "text-danger"
        return;
    }
if(!emailPattern.test(inPutEmail)){
message.textContent = "Enter valid email";
message.className =  "text-danger";
}
if(!phoneRegex.test(phoneNumber)){
message.textContent = "phoneNumber should be like +256775779233 or 0775779233";
message.className =  "text-danger";
}
if(!inputName.test(inputName)){
message.textContent = "name must start with capital letter and contain only letters";
message.className =  "text-danger";
}
if(!vehicleNumber.test(vehicleNumber)){
message.textContent = "vehicle nummberplate should be like UBA";
message.className =  "text-danger";
}
//create new row using javascript
const newRow= document.createElement("tr")
newRow.innerHTML = `<td>${inputName}</td>
      <td>${inputEmail}</td>
      <td>${phoneNumber}</td>
      <td>${vehicleNumber}</td>`

      //append row in table
      tableBody.appendChild(newRow);

//success
message.textContent= "customer registered successful";
message.className= "text-success";
});
//clear form
loginForm.rest();
