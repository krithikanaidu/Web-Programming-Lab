// EXPERIMENT 5: Event loop. Predict the output BEFORE running!
// RUN:  node 02-event-loop.js
// ANSWER ORDER: 1 start, 2 end, 3 nextTick (node only), 4 promise, 5 timeout 0, 6 timeout 100

console.log('1 start');

setTimeout(() => console.log('5 timeout 0ms'), 0);
setTimeout(() => console.log('6 timeout 100ms'), 100);

Promise.resolve().then(() => console.log('4 promise (microtask)'));

process.nextTick(() => console.log('3 nextTick (node only)'));

console.log('2 end');

/* EXPLANATION (write this in viva):
   1. JavaScript is single-threaded: one CALL STACK runs synchronous code first.
   2. setTimeout / events / fetch are handled by Web APIs (browser) or libuv (Node) and
      their callbacks wait in a QUEUE.
   3. MICROTASK queue (promises) is emptied before the MACROTASK queue (setTimeout).
   4. The EVENT LOOP moves a callback onto the stack only when the stack is empty.
*/
