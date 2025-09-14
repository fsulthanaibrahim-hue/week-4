                                   //Prototypes & prototype chain basics

                  //Prototype
// let person = {
//     greet: function() {
//         console.log("Hello!");
//      }
// };
// person.greet();

           
                  //Prototype chain
// let animal = {
//     eat: function() {
//         console.log("Eating...");
//     }
// };
// let dog = Object.create(animal);
// dog.bark = function() {
//     console.log("Woof!");
// };
// dog.bark();
// dog.eat();

                                   //ES6 classes with inheritance
               

// class student {
//   constructor(name,age,standard) {
//     this.name = name;
//     this.age = age;
//     this.standard = standard;
//   }
//   greet() {
//   console.log(`My name is ${this.name}, I am ${this.age} years old, I am studying ${this.standard} standard.`);
//   }
// }
// let S1 = new student("Anu", 15, "10th");
// let S2 = new student("Smith", 10, "5th");
// S1.greet();
// S2.greet();



                                  //JSON Handling
// let person = {name: "Aju", age: 22};
// localStorage.setItem("person", JSON.stringify(person));
// let savedPerson = JSON.parse(localStorage.getItem("person"));
// console.log(savedPerson.name);
// console.log(savedPerson.age);


     
                                   //Call, Apply, Bind methods
               //Call
// let person1 = {
//     name: "Aju",
//     greet: function(city) {
//             console.log(`Hello, I am ${this.name} from ${city}`);
//     }
// };
// let person2 = {name: "Maya"};
// person1.greet.call(person2, "Kochi");                   


               //Apply
// let person1 = {
//     name: "Aju",
//     greet: function(city, country) {
//         console.log(`Hello, I am ${this.name} from ${city}, ${country}`);
//     }
// };
// let person2 = {name: "Maya" };
// person1.greet.apply(person2, ["Kochi", "India"]);


              //Bind 
// let person1 = {
//     name: "Aju",
//     greet: function() {
//         console.log(`Hello, I am ${this.name}`);
//     }
// };
// let person2 = {name: "Maya"};
// let newFunc = person1.greet.bind(person2);
// newFunc();









