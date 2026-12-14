// TASK: PREDICTED: even/odd, prime, factorial for a given number (control flow + loops).
// Edit this file only. Reload the browser after saving.

function isPrime(n) {
  if (n < 2) return false;
  for (let i = 2; i * i <= n; i++) if (n % i === 0) return false;
  return true;
}
function factorial(n) {
  let f = 1;
  for (let i = 2; i <= n; i++) f *= i;
  return f;
}
function run() {
  const n = parseInt(document.getElementById('num').value);
  if (isNaN(n) || n < 0) { document.getElementById('result').textContent = 'Enter a non-negative number'; return; }
  document.getElementById('result').innerHTML =
    n + ' is ' + (n % 2 === 0 ? 'Even' : 'Odd') + '<br>' +
    n + ' is ' + (isPrime(n) ? '' : 'not ') + 'Prime<br>' +
    'Factorial = ' + factorial(n);
}
