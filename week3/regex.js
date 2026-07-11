let sentence = "my name is Ankunda Shifra";
let pattern = /shifra/g;
let searchResult = pattern.test(sentence);
console.log(searchResult)
let email = "shifra.ankunda@gmail.com"
let emailPattern = /^[^\s@]+@[^\s@]+.[^\s@]+$/
let testResult = emailPattern.test(email);
console.log(testResult);