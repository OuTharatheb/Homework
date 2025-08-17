// Exercise 1: Write a function with a parameter that returns the square of the number and make another one using arrow function.
function square(a){
    return a**2;
} ;
console.log(square(2))


const arrowsquare = (a) => a**2;
console.log(arrowsquare(2));
// Exercise 2: Write a function with a parameter that prints double the number to the console (no return) and make another one using arrow function.
function double(a){
    console.log(a*2);
}
square(2);

const arrowdouble = (a) => a*2;
console.log(arrowdouble(2));
// Exercise 3: Write a function with no parameter that returns the value of Pi and make another one using arrow function.
function Pi(){
    return 3.14;
}
console.log(Pi());

const arrowFuntion = () => 3.14;
console.log(arrowFuntion());
// Exercise 4: Write a function with no parameter and no return that prints "Hello!" to the console and make another one using arrow function.
function print(){
    console.log("Hello");
}
print();

const arrowprint = () =>"Hello";
console.log(arrowprint());