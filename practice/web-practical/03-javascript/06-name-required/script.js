// TASK: Show name when entered, otherwise show "Name is required" (and an alert).
// Edit this file only. Reload the browser after saving.

function submitName() {
  const name = document.getElementById('name').value.trim();
  const out = document.getElementById('result');

  if (name === '') {
    alert('Name is required');
    out.textContent = 'Name is required';
    out.className = 'error';
  } else {
    out.textContent = 'Hello, ' + name + '!';
    out.className = '';
  }
}
