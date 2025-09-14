                    
                    //.forEach()

// let numbers = [1, 2, 3, 4];
// numbers.forEach(function(num) {
//    console.log(num * 2);    
// });


// let fruits = ["apple", "banana", "mang
// fruits.forEach(function(fruits) {
//     console.log(fruits);
// })


// let days = ["Monday", "Tuesday", "Wednesday"];
// days.forEach(function(days) {
//     console.log(days);
// });


// let numbers = [10, 20, 30];
// numbers.forEach(function(num) {
//     console.log(num * 2);
// });


// let colors = ["red", "green", "blue"];
// colors.forEach(function(c) {
//     console.log("Colors is: " + c);
// });


// let prices = [100, 200, 300];
// prices.forEach(function(p, index) {
//     console.log("Index " + index + " -> " + p);
// });


// let vegetables = ["Onion", "Tomato", "Carrot"];
// vegetables.forEach(function(veg) {
//     console.log(veg);
// });



                    //.map()

// let numbers = [1, 2, 3, 4];
// let doubled = numbers.map(function(num) {
//     return num * 2;
// });
// console.log(doubled);


// let numbers = [1, 2, 3, 4];
// let squared = numbers.map(function(num) {
//     return num * num;
// });
// console.log(squared);


// let names = ["ammu", "raju", "salim"];
// let upperNames =  names.map(function(name) {
//     return name.toUpperCase();
// });
// console.log(upperNames);


// let numbers = [1, 2, 3, 4];
// let doubled = numbers.map (n => n * 2);
// console.log(doubled);


// let names = ["arun", "meenu", "shyam"];
// let greetings = names.map(n => "Hello " + n);
// console.log(greetings);


// let users = [
//     {name: "Aysha", age: 20 },
//     {name: "Rahul", age: 25 }
// ];
// names = users.map(user => user.name);
// console.log(names);



                  //.filter()

// let numbers = [1, 2, 3, 4, 5, 6];
// let evens = numbers.filter(function(num) {
//     return num % 2 === 0;
// });
// console.log(evens);


// let numbers = [5, 8, 12, 15, 20];
// let num = numbers.filter(function(n) {
//     return n >= 10;
// });
// console.log(num);


// let words = ["car", "bus", "bicycle", "train"];
// let word = words.filter(function(w) {
//     return w.length > 3;
// });
// console.log(word);


// let students = [
//     {name: "Aysha", marks: 80 },
//     {name: "Rahul", marks: 40 },
//     {name: "Meera", marks: 90 },
// ];
// let passed = students.filter(s => s.marks >= 50);
// console.log(passed);



                  //.reduce()

// let numbers = [1, 2, 3, 4];
// let sum = numbers.reduce(function(total, num) {
//     return total + num;
// }, 0);
// console.log(sum);


// let numbers = [2, 4, 6, 8];
// let sum = numbers.reduce(function(total, num) {
//     return total + num;
// });
// console.log(sum);


// let numbers = [10, 5, 7, 20];
// let num = numbers.reduce(function(biggest ) {
//     return biggest ;
// });
// console.log(num);


// let numbers = [10, 2, 8, 5];
// let min = numbers.reduce((acc, num) => num < acc ? num : acc, numbers[0]);
// console.log(min);


// let people = [
//     {name: "Aysha", city: "Kochi" },
//     {name: "Rahul", city: "Delhi" },
//     {name: "Meera", city: "Kochi" }                    
// ];
// let grouped = people.reduce((acc, person) => {
//     (acc[person.city] = acc[person.city] || []).push(person.name);
//     return acc;
// }, {});
// console.log(grouped);      

                    

                                //Sorting With Compare Functions

// let numbers = [20, 5, 100];
// console.log(numbers.sort());


// let numbers = [20, 5, 100, 50];
// numbers.sort((a, b) => a - b);
// console.log(numbers);


// let fruits = ["banana", "apple", "mango"];
// fruits.sort((a, b) => a.localeCompare(b));
// console.log(fruits);


// let numbers = [20, 5, 100, 50];
// numbers.sort((a, b) => b - a);
// console.log(numbers);


// let people = [
//     {name: "Asha", age: 25},
//     {name: "Rahul", age: 20},
//     {name: "Meera", age: 30}
// ];
// people.sort((a, b) => a.age - b.age);
// console.log(people);


                                    //for...in vs for...of vs forEach()

                //for...in
// let person = {name: "Asha", age: 20, city: "Kochi"};
// for (let key in person) {
//     console.log(key , ":" , person[key]);
// }

// let numbers = [10, 20, 30];
// for (let index in numbers) {
//     console.log(index, ":", numbers[index]);
// }

// let car = {brand: "Toyota", model: "Corolla", year: 2022};
// for(let key in car) {
//      console.log(key, ":", car[key]);
// }                    

// let fruits = ["apple", "banana", "mango"];
// for(let index in fruits) {
//     console.log(index, ":", fruits[index]);
// }



               //for...of
// let numbers = [10, 20, 30];
// for(let value of numbers) {
//     console.log(value);
// }

// let word = "Hello";
// for(let char of word) {
//     console.log(char);
// }

// let fruits = ["apple", "banana", "mango"];
// for (let fruit of fruits) {
//     console.log(fruit);
// }

// let word = "Hi";
// for (let ch of word) {
//     console.log(ch);
// }

// let numbers = new Set ([1, 2, 3, 4]);
// for(let num of numbers) {
//     console.log(num);
// }


               //.forEach()
// let numbers = [10, 20, 30];
// numbers.forEach(value => {
//     console.log(value);
// });               

// let numbers = [10, 20, 30];
// numbers.forEach((value, index) => {
//     console.log(index, ":", value);
// });

// let numbers =  [1, 2, 3];
// numbers.forEach(num => {
//     console.log(num);
// });

// let numbers = [10, 20, 30];
// numbers.forEach((num, index) => {
//     console.log("Index:", index, "value:", num);
// });


                                    //Method Chaining
             
                 //without chaining                   
// let numbers = [1, 2, 3, 4, 5];
// let doubled = numbers.map(n => n * 2);
// let evens = doubled.filter(n => n % 2 === 0);
// console.log(evens);                    

                 //with chaining
// let numbers = [1, 2, 3, 4, 5];
// let result = numbers
//   .map(n => n * 2)
//   .filter(n => n % 2 === 0);
// console.log(result);  





                          //.forEach()

// let fruits = ["apple", "banana", "mango"];
// fruits.forEach(fruit => console.log(fruit));


// let days = ["Monday", "Tuesday", "Wednesday"];
// days.forEach(day => console.log(day));


                           //.map()

// let numbers = [1, 2, 3, 4];
// doubled = numbers.map(num => num * 2);
// console.log(doubled);


// let fruits = ["apple", "banana", "mango"];
// fruits.map(fruit => fruit);
// console.log(fruits);


                           //.filter()

// let numbers = [1, 2, 3, 4];
// evens = numbers.filter(num => num % 2 === 0);
// console.log(evens);


// let fruits = ["apple", "banana", "mango"];
// fruits.filter(fruit => fruit);
// console.log(fruits);


                         //.reduce()

// let numbers = [1, 2, 3, 4];
// sum = numbers.reduce((acc, num) => acc + num, 0);
// console.log(sum);


// let numbers = [10, 25];
// sum = numbers.reduce((numb) => numb );
// console.log(sum);
