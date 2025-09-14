                                    //Creating objects & adding method

// let car = {
//     brand: "Maruti",
//     model: "Swift",
//     start:  function() {
//         console.log(this.brand + " car started!");
//     }
// };
// car.color = "Red";
// car.drive = function() {
//     console.log("Car is moving...");
// };
// console.log(car);
// car.start();
// car.drive();


                                    //The this keyword in methods
// let person = {
//     name: "Aju",
//     sayName: function() {
//         console.log("Ente peru " + this.name);
//     }
// };
// person.sayName();


// let student = {
//     name: "John",
//     greet: function() {
//         console.log("Hello " + this.name);
//     }
// };
// student.greet();


// let student = {
//     name: "Anu",
//     greet: function() {
//         console.log("Hi " + this.name);
//     }
// };
// student.greet();


                                    //Object & array destructuring

                         //Array destructuring

          //Normal way
// let fruits = ["apple", "banana", "mango"];
// let first = fruits[0];
// let second = fruits[1];
// console.log(first, second);                                                  

          //Destructuring way
// let fruits = ["apple", "banana", "mango"];
// let [first, second] = fruits;
// console.log(first, second);          

                         //Object destructuring
      
          //Normal way
// let fruit = {name: "Apple", color: "Green"};
// let name = fruit.name;
// let color = fruit.color;
// console.log(name, color);

          //Destructing way
// let fruit = {name: "Apple", color: "Green"};
// let {name, color} = fruit;
// console.log(name, color);


                                    //Simple closure examples in real-world context

                    //Real world                                    
//         //1.Bank Account
// function createAccount() {
//     let balance = 0;
//     return function(deposit) {
//         balance += deposit;
//         console.log("Current balance: " + balance);
//     };
// }
// let myAccount = createAccount();
// myAccount(100);
// myAccount(50);                                                      
// myAccount(25);

           
//             //2.Counter
// function createCounter() {
//     let count = 0;
//     return function() {
//         count++;
//         console.log("Count is: " + count);
//     };
// }            
// let counter = createCounter();
// counter();
// counter();
// counter();


//                 //3.Restaurant Order
// function orderFood(customer) {
//     return function(food) {
//         console.log(customer + " ordered " + food);
//     };
// }                
// let orderForAju = orderFood("Aju");
// let orderForAnu = orderFood("Anu");
// orderForAju("Biriyani");
// orderForAju("Juice");
// orderForAnu("Pizza");


