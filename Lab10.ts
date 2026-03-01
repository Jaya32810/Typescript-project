// interface User {
//   readonly id: number; 
//   name: string;
//   age?: number;          
// }
// let user1: User = {
//   id: 563,
//   name: "Jaya",
//   age: 21
// }
// console.log("ID:", user1.id);
// console.log("Name:", user1.name);
// console.log("Age:", user1.age);

interface Calculator {
  add(a: number, b: number): number;
  multiply(a: number, b: number): number;
}
let calc: Calculator = {
  add(a: number, b: number): number {
    return a + b;
  },
  multiply(a: number, b: number): number {
    return a * b;
  }
};
console.log("Addition =", calc.add(10, 5));
console.log("Multiplication =", calc.multiply(10, 5));