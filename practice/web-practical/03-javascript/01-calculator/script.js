// TASK: Take two numbers, add/subtract/multiply/divide, display the result.
// Edit this file only. Reload the browser after saving.

function calc(op) {
  // .value is a STRING, so convert with parseFloat (otherwise "2"+"3" = "23")
  const a = parseFloat(document.getElementById('n1').value);
  const b = parseFloat(document.getElementById('n2').value);
  const out = document.getElementById('result');

  if (isNaN(a) || isNaN(b)) { out.textContent = 'Please enter both numbers'; return; }

  let r;
  if (op === '+') r = a + b;
  else if (op === '-') r = a - b;
  else if (op === '*') r = a * b;
  else if (op === '/') r = (b === 0) ? 'Cannot divide by zero' : a / b;

  out.textContent = 'Result: ' + r;
}
