//   console.log("hello js");


           //Global Scope
// var c1 = "HTML";
// let c2 = "CSS";
// const c3 = "JavaScript";

// function message() {
//     console.log(c1);
//     console.log(c2);
//     console.log(c3);
// }
// message();

//     console.log(c1);
//     console.log(c2);
//     console.log(c3);



          //Function scope
// var c1 = "HTML";
// let c2 = "CSS";
// const c3 = "JavaScript";

// function message() {
    
//     if(true) {
//         var c1 = "HTML";          //Function scoped
//         let c2 = "CSS";           //Block scoped
//         const c3 = "JavaScript";  //Block scoped
//          console.log(c1);
//          console.log(c2);
//          console.log(c3);
//     }

//     console.log(c1);
//     console.log(c2);
//     console.log(c3);
// }

// message();

//     console.log(c1);
//     console.log(c2);
//     console.log(c3);



                     //Arrow function

// function message() {
//     console.log("Good Morning");
// }
// message();

                   //Anonymous function   

// let fun1 = function () {
//     console.log("Good Morning");
// }
// fun1();


                   //anonymous function nne arrow function akkunath
// let fun2 = () => console.log("Good Morning");
// fun2();



// let sum = (x, y) => console.log(x + y);
// sum(10, 5);

       //(oru value pass cheyth kayinal +ve ahno -ve ahno nn check cheyyan)
// let number = (num) => { if(num > 0) {
//     console.log("Positive");
// }else {
//     console.log("Negative");
// }
// }
// number(-10);


// var arr1 = ["Onion", "Cabbage", "Tomato", "Garlic"];

// var num = [10, 20, 30, 40];

// var str = "Hello";

//          //for of loop
// for(let x of str) {
//     console.log(x + "img");
// }



               //Rest Parameters
// function sum(num1, num2) {

//     let sum = 0;
//     for(let x of numb){
//         sum =+ x;        //(sum = sum + x)

//     }
//     console.log(num1 + num2);

// }
// sum (10, 20);



                
                //Spread operators
             
          //array method      
// let arr1 = [10, 20, 30];

// let arr2 = [40, 50, 60];

// let arr3 = arr1.concat(arr2);
// arr3.push(70);

// console.log(arr1);
// console.log(arr2);
// console.log(arr3);

// console.log(...arr1);
// console.log(...arr2);
// console.log(...arr3);


           //object method
// let obj1 = {
//     country: "India",
//     capital: "New Delhi"
// }

// let obj2 = {
//     language: "Hindi"
// }

// let obj3 = {
//     pops: 20000
// }

// let obj4 = {...obj1, ...obj2, ...obj3}

// console.log(obj4);



                 //Destructuring Assignments
  
        //Array destructuring
// let arr1 = ["Kerala", "Malayalam", 10000, ["TRV", "COk", "CCJ", "CNN"]];

// let [state, language, population, [a1, a2, a3, a4]] = arr1;             //(ithaan destructuring ellm single line ll thannee)

// // let state = arr1[0];
// // let language = arr1[1];
// // let population = arr1[2];


// console.log(state);
// console.log(language);
// console.log(population);
// console.log(a1);
// console.log(a2);
// console.log(a3);
// console.log(a4);



         //Object destructuring
// let obj1 = {
//     state: "Kerala",
//     language: "Malayalam",
//     population: 10000,

//     airports: {
//         a1: "TRV",
//         a2: "COK",
//         a3: "CCJ",
//         a4: "CNN",
//     }
// }

// let {state, language, population, airports: {a1, a2, a3, a4}} = obj1;



// // let state = obj1.state;
// // let language = obj1.language;
// // let population = obj1.population;

// console.log(state);
// console.log(language);
// console.log(population);
// console.log(a1);
// console.log(a2);
// console.log(a3);
// console.log(a4);


                      //Call, Apply, Bind methods
      
// let person = {
//        name: "Anu",
// };                      
// function greet(city, country) {
//        console.log(`Hello, I am ${this.name} from ${city}, ${country}`);
// }
// greet.call(person, "Kochi", "India");
// greet.apply(person, ["kochi", "India"]);
// let newGreet = greet.bind(person, "Kochi", "India");
// newGreet();


                                   //Set & Map – use cases & operations

                          //Set   
                  //Common operation on set        
// let numbers = new Set();
// numbers.add(10);
// numbers.add(20);
// numbers.add(10);

// console.log(numbers);

// console.log(numbers.has(20));

// numbers.delete(10);
// console.log(numbers);

// console.log(numbers.size);

// for(let num of numbers) {
//         console.log(num);
// }

// numbers.clear();


// let arr = [1, 2, 2, 3, 3, 4];
// let unique = [...new Set(arr)];                     (extra copy number nne dlt akan)
// console.log(unique);                














