// Arrays, objects, functions, closures, array methods.   RUN: node 03-arrays-objects-functions.js

const nums = [5, 2, 8, 1];
nums.push(10); nums.pop(); nums.unshift(0); nums.shift();
console.log(nums.length, nums.indexOf(8), nums.includes(2));
console.log('sorted:', [...nums].sort((a, b) => a - b));
console.log('doubled:', nums.map(x => x * 2));
console.log('>2:', nums.filter(x => x > 2));
console.log('sum:', nums.reduce((s, x) => s + x, 0));
console.log('max:', Math.max(...nums));

const student = { name: 'Asha', marks: [80, 90, 70], address: { city: 'Mumbai' } };
student.age = 20;
console.log(student.name, student['age'], student.address.city);
for (const key in student) console.log(key, '->', student[key]);
const { name, age } = student;          // destructuring
console.log(name, age);

// functions: declaration, expression, arrow, default param
function add(a, b = 0) { return a + b; }
const mul = function (a, b) { return a * b; };
const square = x => x * x;
console.log(add(2, 3), add(5), mul(3, 4), square(5));

// closure
function makeCounter() { let c = 0; return () => ++c; }
const counter = makeCounter();
console.log(counter(), counter(), counter());

// callbacks, promises, async/await
function wait(ms) { return new Promise(res => setTimeout(res, ms)); }
async function main() {
  console.log('waiting...');
  await wait(500);
  console.log('done after 500ms');
}
main();

// strings, template literals, spread, JSON
const s = 'Hello World';
console.log(s.length, s.toUpperCase(), s.slice(0, 5), s.split(' '), s.replace('World', 'JS'));
console.log(`Hi ${student.name}, total = ${student.marks.reduce((a, b) => a + b)}`);
console.log(JSON.stringify(student), JSON.parse('{"x":1}'));
