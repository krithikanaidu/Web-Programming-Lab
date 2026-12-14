// TASK: PREDICTED: print table of a number (loop) into a list or table.
// Edit this file only. Reload the browser after saving.

function makeTable() {
  const n = parseInt(document.getElementById('num').value);
  if (isNaN(n)) { document.getElementById('result').textContent = 'Enter a number'; return; }
  let html = '<table border="1" cellpadding="6" style="border-collapse:collapse">';
  for (let i = 1; i <= 10; i++) {
    html += '<tr><td>' + n + ' x ' + i + '</td><td>' + (n * i) + '</td></tr>';
  }
  html += '</table>';
  document.getElementById('result').innerHTML = html;
}
