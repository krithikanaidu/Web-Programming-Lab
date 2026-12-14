// TASK: PREDICTED: typing in a box hides list items that do not match.
// Edit this file only. Reload the browser after saving.

document.getElementById('search').addEventListener('input', function (e) {
  const q = e.target.value.toLowerCase();
  const items = document.querySelectorAll('#list li');
  items.forEach(function (li) {
    li.style.display = li.textContent.toLowerCase().includes(q) ? 'list-item' : 'none';
  });
});
