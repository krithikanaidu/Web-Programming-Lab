// TASK: Button click shows a hidden message; click again hides it.
// Edit this file only. Reload the browser after saving.

const btn = document.getElementById('btn');
const msg = document.getElementById('msg');

btn.addEventListener('click', function () {
  if (msg.style.display === 'none') {
    msg.style.display = 'block';
    btn.textContent = 'Hide message';
  } else {
    msg.style.display = 'none';
    btn.textContent = 'Show message';
  }
});

// Another way: toggle a CSS class instead of changing style directly
//   msg.classList.toggle('hidden');   (with .hidden { display: none; } in CSS)
