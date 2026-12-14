// Node basics that can be asked in viva/practical: modules, fs, path, os, events.
// RUN: node 06-node-modules-fs.js
const fs = require('fs');
const path = require('path');
const os = require('os');
const EventEmitter = require('events');

fs.writeFileSync('demo.txt', 'Hello from Node\n');           // write (sync)
fs.appendFileSync('demo.txt', 'Second line\n');
console.log(fs.readFileSync('demo.txt', 'utf8'));              // read (sync)

fs.readFile('demo.txt', 'utf8', (err, data) => {               // read (async callback)
  if (err) return console.log('Error:', err.message);
  console.log('Async read, length =', data.length);
});

console.log('File name:', path.basename(__filename), '| Platform:', os.platform());

const emitter = new EventEmitter();                            // events
emitter.on('greet', name => console.log('Hello', name));
emitter.emit('greet', 'Asha');

// Your own module: export in one file, import in another
//   math.js:  module.exports = { add: (a, b) => a + b };
//   main.js:  const { add } = require('./math');
