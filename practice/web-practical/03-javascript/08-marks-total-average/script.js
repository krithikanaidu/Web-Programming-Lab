// TASK: Marks of 3 subjects; show total, average and pass/fail grade.
// Edit this file only. Reload the browser after saving.

function calculate() {
  const m1 = Number(document.getElementById('m1').value);
  const m2 = Number(document.getElementById('m2').value);
  const m3 = Number(document.getElementById('m3').value);

  const total = m1 + m2 + m3;
  const avg = total / 3;

  let grade;
  if (avg >= 75) grade = 'Distinction';
  else if (avg >= 60) grade = 'First Class';
  else if (avg >= 40) grade = 'Pass';
  else grade = 'Fail';

  document.getElementById('result').innerHTML =
    'Total: ' + total + '<br>Average: ' + avg.toFixed(2) + '<br>Result: ' + grade;
}
