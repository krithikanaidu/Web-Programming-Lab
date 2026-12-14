// TASK: PREDICTED: weight + height -> BMI and category.
// Edit this file only. Reload the browser after saving.

function bmi() {
  const w = parseFloat(document.getElementById('w').value);
  const h = parseFloat(document.getElementById('h').value) / 100;   // cm -> m
  if (isNaN(w) || isNaN(h) || h <= 0) { document.getElementById('result').textContent = 'Enter valid values'; return; }
  const b = w / (h * h);
  let cat = b < 18.5 ? 'Underweight' : b < 25 ? 'Normal' : b < 30 ? 'Overweight' : 'Obese';
  document.getElementById('result').textContent = 'BMI: ' + b.toFixed(1) + ' (' + cat + ')';
}
