// Assignment:01

// function Person(name,age){
//     this.name = name
//     this.age = age
// }

// Person.prototype.greet = function(){
//     alert("Hello!");
// };

// var person1 = new Person("Mustafa");
// person1.greet();

// Assignment:02

// function Citizen(name){
//     this.name = name
// }
// Citizen.prototype.greet = function(){
//     console.log("Hello!");

// };
// var person1 = new Citizen("Hassan");
// var person2 = new Citizen("Sheraz");
// console.log(person1.greet === person2.greet);

// Assignment:03

// function Person(name){
//     this.name = name
// }
// Person.prototype.species = "Human";

// var person1 = new Person("Hassan");
// var person2 = new Person("Yaseen");
// console.log(person1.species === person2.species)

// Assignment:04

// function Person(name){
//     this.name = name
// }
// Person.prototype.greet = function(){
//     alert("Hello!")
// }
// var person1 = new Person("Yaseen");
// var person2 = new Person("Hassan");

// person1.greet = function(){
//     alert("Hi Dear.")
// }
// person1.greet();
// person2.greet();

// Assignment:05

// function Person(name){
//     this.name = name;
// }
// Person.prototype.greet = function(){
//     console.log("Hello!")
// }
// var person1 = new Person("Ali");
// console.log("greet" in person1)
// console.log("age" in person1)

// Assignment:06

// function Person(name){
//     this.name = name
// }

// Person.prototype.identity = function(){
//     console.log("Hello! i am " + this.name)
// }
// Person.prototype.game = function(){
//     console.log(this.name + " is playing Cricket")
// }
// Person.prototype.eat = function(){
//     console.log(this.name + " is eating Food.")
// }
// var person1 = new Person("Hassan");
// var person2 = new Person("Mustafa");
// person1.identity();
// person1.game();
// person2.eat();

// Assignment:07

// function Car(brand,year){
//     this.brand = brand
//     this.year = year
// }
// Car.prototype.getInfo = function(){
//     return "Car Brand: " + this.brand + ", year: " + this.year
// }

// var car1 = new Car ("Toyota", 2024)
// var car2 = new Car ("Unique", 2025)

// console.log(car1.getInfo());
// console.log(car2.getInfo());

// Assignment:08

// function Car(brand, year){
//     this.brand = brand
//     this.year = year
// }
// Car.prototype.getInfo = function(){
//     return this.brand + " - " + this.year;
// }

// var car1 = new Car("Unique" , 2024)
// var car2 = new Car("Super Star" , 2025)
// console.log(car1.getInfo === car2.getInfo);

// Assignment:09

// function Person(name){
//     this.name = name
// }
// var person1 = new Person("Ali");
// alert(person1.constructor === Person)
