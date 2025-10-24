// Assignment:01

// function Person(name,age){
//     this.name = name
//     this.age = age
// }

// Assignment:02

// var person1 = new Person("Mustafa", 19);
// var person2 = new Person("Hassan", 18);
// var person3 = new Person("Yaseen", 25);
// console.log(person1)
// console.log(person2)
// console.log(person3)

// Assignment:03

// function Student(name,age){
//     this.name = name
//     this.age = age
//     this.sayHi = function(){
//         alert("Hi " + this.name);
//     }
// }
// var std1 = new Student("Mustafa", 19);
// std1.sayHi();

// Assignment:04

// function Students(name,age){
//     this.name = name
//     this.age = age
//     this.sayHi = function(){
//         alert("Hi " + this.name);
//     }
// }
// var std1 = new Students("Mustafa", 19);
// var std2 = new Students("Hassan", 18);
// var std3 = new Students("Yaseen", 6);
// std1.sayHi();
// std2.sayHi();
// std3.sayHi();

// Assignment:05

// function Citizens(name,age){
//     this.name = name
//     this.age = age || 18
// }
// var citi1 = new Citizens("Ali")
// console.log(citi1)

// Assignment:06

// function People(name,age,rollNum){
//     this.name = name
//     this.age = age
//     this.rollNum = rollNum
// }
// var person1 = new People("Mustafa" , 19 , 356229);
// person1.city = "Karachi";
// console.log(person1);

// Assignment:07

// function Engine(type){
//     this.type = type
// }

// function Car(name,model,engineType){
//     this.name = name
//     this.model = model
//     this.engine = new Engine(engineType)
    
// }
// var carp1 = new Car("Corola","Toyota","petrol")
// console.log(carp1);

// Assignment:08

// function Zoo (animal,age,dangerous){
//     this.animal = animal
//     this.age = age
//     this.dangerous = dangerous
// }
// var animal1 = new Zoo("Tiger",9,"Yes");
// console.log(animal1 instanceof Zoo)

// Assignment:09

// function Person(name,age){
//     this.name = name
//     this.age = age
//     return { name: "Ali", age: 19};
    
// }
// var person1 = new Person("Mustafa", 19);
// console.log(person1);

// Assignment:10

// function Student(name,grade){
//     this.name = name
//     this.grade = grade
// }
// var students = [
//     new Student("Mustafa" , "A"),
//     new Student("Ali" , "B"),
//     new Student("Ahsan" , "C")
// ]
// console.log(students);