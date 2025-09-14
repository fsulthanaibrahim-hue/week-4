                          //Function declaration, expression, arrow function
          
              //Declaration                
// function greet() {
//     return "Hello!";
// }
// console.log(greet());


// function add(a, b) {
//         return a + b;
// }
// console.log(add(5, 3));


// function square(x) {
//     return x * x;
// }
// console.log(square(4));


// function sayHello(name) {
//     return "Hello " + name;
// }
// console.log(sayHello("Aju"));


// function isEven(num) {
//     return num % 2 === 0;
// }
// console.log(isEven(10));



             //Expression
// const greet = function() {
//     return "Hello!";
// };
// console.log(greet());


// const add = function(a, b) {
//     return a + b;
// }
// console.log(add(5, 4));


// const square = function(x){
//     return x * x;
// };
// console.log(square(4));


// const sayHello = function (name) {
//         return "Hello " + name;
// }
// console.log(sayHello("John"));


// const isEven = function(num) {
//     return num % 2 === 0;
// };
// console.log(isEven(7));



             //Arrow
// const greet = () => {
//     return "Hello!";
// };
// console.log(greet());        


    //(One line short out)
// const greet = () => "Hello!";
// console.log(greet());


// const add = (a, b) => a + b;
// console.log(add(4, 2));


// const square = x => x * x;
// console.log(square(2));


// const sayHello = name => `Hello ${name}`;
// console.log(sayHello("Aju"));   


// const isEven = num => num % 2 === 0;
// console.log(isEven(10));


                          //Anonymous functions & rest/spread operators

         //Anonymous function 
          //(store in variable)                
// const greet = function() {
//     return "Hello!";
// };
// console.log(greet());

            
          //(pass as argument)
// setTimeout(function() {
//     console.log("Hello after 2 sec");
// }, 2000);


         //Rest operators(...)
// function sum(...numbers) {
//     return  numbers.reduce((total, num) => total + num, 0);
// }
// console.log(sum(1, 2, 3, 4));


         //Spread operators(...)
            //Array spread
// const arr1 = [1, 2, 3];
// const arr2 = [4, 5];
// const combined = [...arr1, ...arr2];
// console.log(combined);

            //Object spread
// const person = {name: "Aju", age: 20};
// const extra = {place: "Kochi"};
// const full = {...person, ...extra};
// console.log(full);


                           //Scope: global, block, function

          //Global scope
// let name = "Aju";
// function greet() {
//     console.log("Hello " + name);
// }
// greet();
// console.log(name);


          //Function scope
// let message = "Hello!";
// function greet() {
//     console.log(message);
// }           
// greet();
// console.log(message);


          //Block scope
// let fruit;          
// {
//     fruit = "Mango";
//     console.log(fruit);
// }
// console.log(fruit);


                           //Lexical environment basics (no execution context deep dive yet)

// function outer() {
//     let a = 10;
//     function inner () {
//         let b = 20;
//         console.log(a + b);
//     }
//     inner();
// }
//  outer();                           















