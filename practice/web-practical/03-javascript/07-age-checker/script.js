// TASK: Take age; display Minor if below 18 else Adult.
// Edit this file only. Reload the browser after saving.

function check() {
  const age = parseInt(document.getElementById('age').value);
  const out = document.getElementById('result');

  if (isNaN(age) || age < 0) out.textContent = 'Enter a valid age';
  else if (age < 18) out.textContent = 'You are a Minor';
  else out.textContent = 'You are an Adult';
}
