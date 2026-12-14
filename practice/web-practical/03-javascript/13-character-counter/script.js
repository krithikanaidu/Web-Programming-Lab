// TASK: PREDICTED: live count of characters and words in a textarea.
// Edit this file only. Reload the browser after saving.

document.getElementById('text').addEventListener('input', function (e) {
  const t = e.target.value;
  const words = t.trim() === '' ? 0 : t.trim().split(/\s+/).length;
  document.getElementById('result').textContent = 'Characters: ' + t.length + ' | Words: ' + words;
});
