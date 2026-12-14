// EXPERIMENT 3: control flow statements and loops.
// RUN:  node 01-control-flow-loops.js        (in this folder, in the terminal)

// if / else if / else
const marks = 72;
if (marks >= 75) console.log('Distinction');
else if (marks >= 60) console.log('First class');
else console.log('Pass');

// switch
const day = 3;
switch (day) {
  case 1: console.log('Monday'); break;
  case 2: console.log('Tuesday'); break;
  case 3: console.log('Wednesday'); break;
  default: console.log('Other day');
}

// for: multiplication table
for (let i = 1; i <= 10; i++) console.log(`5 x ${i} = ${5 * i}`);

// while: sum of digits
let n = 1234, sum = 0;
while (n > 0) { sum += n % 10; n = Math.floor(n / 10); }
console.log('Sum of digits:', sum);

// do...while
let k = 0;
do { console.log('k =', k); k++; } while (k < 3);

// factorial, fibonacci, prime, palindrome, even/odd
function factorial(n) { let f = 1; for (let i = 2; i <= n; i++) f *= i; return f; }
console.log('5! =', factorial(5));

let a = 0, b = 1, fib = [];
for (let i = 0; i < 10; i++) { fib.push(a); [a, b] = [b, a + b]; }
console.log('Fibonacci:', fib.join(', '));

function isPrime(n) { if (n < 2) return false; for (let i = 2; i * i <= n; i++) if (n % i === 0) return false; return true; }
console.log('Primes up to 30:', [...Array(31).keys()].filter(isPrime).join(', '));

const isPalindrome = s => s === s.split('').reverse().join('');
console.log('madam palindrome?', isPalindrome('madam'));

for (let i = 1; i <= 5; i++) console.log(i + (i % 2 === 0 ? ' is even' : ' is odd'));

// pattern printing
for (let i = 1; i <= 4; i++) console.log('*'.repeat(i));

// break and continue
for (let i = 1; i <= 10; i++) { if (i === 3) continue; if (i === 7) break; console.log('i =', i); }
