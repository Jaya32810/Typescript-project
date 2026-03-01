// function greetUser(name:string,title?:string):string{
//     if(title){
//         return `Hello, ${title} ${name}!`;
//     }
//     else{
//         return `Hello, ${name}!`;
//     }
// }
// console.log(greetUser("Jaya"));
// console.log(greetUser("Venkat", "Mr."));

type Operation = (a:number,b:number)=>number;
const add:Operation =(a,b)=>{
    return a+b;
};
const multiply:Operation =(a,b)=>{
    return a*b;
};
console.log("Addition:", add(10, 5));
console.log("Multiplication:", multiply(10, 5));

