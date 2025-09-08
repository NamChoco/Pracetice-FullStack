console.log('This example is different!');
console.log('The result is displayed in the Command Line Interface');

console.log(10**3 + 500 * 3 / 5 )

function min(a, b){
    return a > b ? b : a;
}

console.log(min(1,2))

let foo = 7; 
let add = foo => { foo = foo + 3 }; 

console.log(add(3)) 
console.log(foo)

function say(name = "World"){
    return "Hello" + name;
}

console.log(say(undefined))

const numbers = [2,4,6,8]; 
for (const number in numbers) { 
    console.log(number) 
}

console.log(10 % 5)

let result = "Hello World!";

console.log(result.toLowerCase())

let x,y = 36
console.log(y)