let x = "100.56456";

console.log(isNaN(x)); // false  لي في ال string رجعلي => false
document.write(" 1- Because the String contains a value that can be converted to a Number, not because the String itself is a Number.")

let a = 100;
let b = 2_00.5;
let c = 1e2; 
let d = 2.4;

// Find Smallest Number In All Variables And Return Integer
console.log(Math.trunc(Math.min(a , b , c , d)));

// Use Variables a + d One Time To Get The Needed Output
console.log(Math.pow(a , Math.trunc(d))); // 10000

// Get Integer "2" From d Variable With 4 Methods
console.log(Math.trunc(d));
console.log(Math.floor(d));
console.log(Math.round(d));
console.log(d.toFixed());


// Use Variables b + d To Get This Valus
console.log(); // 66.67 => String
console.log(Math.ceil(b / Math.ceil(d))); // 67 => Number

let y = "Bahaa Tarek Shaheen";

// Include This Method In Your Solution [slice, charAt]
console.log(y.slice(y.indexOf(y.charAt(6)) , 11)); // Tarek

console.log(y.charAt(2).toUpperCase().repeat(8)); // HHHHHHHH

// Return Array
console.log(y.slice(12).split()); // ["Shahien"]



