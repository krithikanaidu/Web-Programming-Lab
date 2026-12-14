// TASK: PREDICTED: toggle password visibility; check strength and match.
// Edit this file only. Reload the browser after saving.

document.getElementById('show').addEventListener('change', function (e) {
  const type = e.target.checked ? 'text' : 'password';
  document.getElementById('pw').type = type;
  document.getElementById('pw2').type = type;
});

function validate() {
  const p1 = document.getElementById('pw').value;
  const p2 = document.getElementById('pw2').value;
  const out = document.getElementById('result');
  if (p1.length < 6) { out.textContent = 'Password must be at least 6 characters'; out.className = 'error'; }
  else if (p1 !== p2) { out.textContent = 'Passwords do not match'; out.className = 'error'; }
  else { out.textContent = 'Registered successfully!'; out.className = ''; }
}
