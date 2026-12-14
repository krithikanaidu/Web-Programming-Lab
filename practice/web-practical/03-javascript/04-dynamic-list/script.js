// TASK: Add items to a list using input; click an item to remove it. Manipulate HTML dynamically.
// Edit this file only. Reload the browser after saving.

function addItem() {
  const input = document.getElementById('task');
  const text = input.value.trim();
  if (text === '') { alert('Please type something'); return; }

  const li = document.createElement('li');       // 1. create
  li.textContent = text;                         // 2. fill
  li.title = 'Click to remove';
  li.style.cursor = 'pointer';
  li.onclick = function () { li.remove(); };     // 3. behaviour
  document.getElementById('list').appendChild(li); // 4. attach to page

  input.value = '';
  input.focus();
}

// Press Enter to add
document.getElementById('task').addEventListener('keydown', e => { if (e.key === 'Enter') addItem(); });
