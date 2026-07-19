 
for (let i = 1; i <= 5; i++) {
    console.log("Hi John");
}
let i = 0;



while (i <= 10) {
    console.log(i);
    i++;
}

for (let i = 1; i <= 10; i++) {
    console.log(i * i);
}

for (let i = 0; i <= 100; i++) {
    if (i % 2 === 0) {
        console.log(i);
    }
}

let sum = 0;

for (let i = 0; i <= 100; i++) {
    sum += i;
}

console.log("The sum of all numbers is", sum);

let m1 = 10;
let n = 30;

for (let i = m1; i <= n; i++) {
    if (i % 2 !== 0) {
        console.log(i);
    }
}

let fruits = ["Apple", "Mango", "Orange", "Banana"];

for (let fruit of fruits) {
    console.log(fruit);
}


let text1 = "learn JavaScript";

for (let i = 0; i < text1.length; i++) {
    console.log(text1[i] + ",");
}


let pattern = "";

for (let i = 1; i <= 7; i++) {
    pattern += "#";
    console.log(pattern);
}