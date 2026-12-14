// TASK: PREDICTED: switch tab content on click; open/close popup.
// Edit this file only. Reload the browser after saving.

function openTab(id) {
  document.querySelectorAll('.tab').forEach(t => t.style.display = 'none');
  document.getElementById(id).style.display = 'block';
}
