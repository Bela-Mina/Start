//prompt for Name and Age//
let userName = prompt("Please Enter Your name");
console.log(`hello ${userName}`);
/*let userAge = prompt("Please Enter Your Age");
console.log(`i am ${userAge} years old`);*/
//calculate year of birth//
let birthYear = prompt("Please Enter Your Bith Year");
birthYear = Number(birthYear);
let currentYear =new Date().getFullYear();
let age = currentYear - birthYear;
console.log(`i am ${age} years old`);



