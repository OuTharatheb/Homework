// Exercise 1: Make an object called 'person' with properties 'name', 'age', and 'city'.
// And use destructuring to extract these properties into variables and print them to the console.
const person = {
    name:"Theb",
    age: "17",
    city:"Pp",
}
const{name, age, city} = person;
console.log(name);
console.log(age);
console.log(city);
// Exercise 2. Make an array called 'fruits' with at least 3 elements.
// Use destructuring to extract the first two elements into variables and print them to the console.
let fruits=['apple' ,'orange' ,'cherry'];
let[first, second, Third]=fruits;
console.log(first);
console.log(second);