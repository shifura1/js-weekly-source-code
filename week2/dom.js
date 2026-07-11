 let body = document.body;
 console.log(body);
//  let allTitles=document.getElementsByTagName("h1");
//  console.log(allTitles);
//  console.log(allTitles.length);

//  for(let i=0; i<allTitiles.length; i++){
//       console.log(allTitles[i]);
//  }
 let allTitiles =document.getElementsByClassName("title");
 console.log(allTitiles);
 
 let firstTitle = document.getElementById('first-title');
console.log(firstTitle);

let secondTitle = document.getElementById('second-title');
console.log(secondTitle);

let thirdTitle = document.getElementById("third-title");
console.log(thirdTitle);
console.log(1+1);

firstTitle.style.color= 'red';
secondTitle.style.color= 'blue';
thirdTitle.style.color= 'green';

firstTitle.style.fontSize= '50px';
