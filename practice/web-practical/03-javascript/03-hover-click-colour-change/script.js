// TASK: Change colour on hover, text on click, background on dropdown change.
// Edit this file only. Reload the browser after saving.

const box = document.getElementById('box');
box.addEventListener('mouseover', () => box.style.background = 'orange');
box.addEventListener('mouseout',  () => box.style.background = 'lightblue');
box.addEventListener('click',     () => box.textContent = 'You clicked me!');
box.addEventListener('dblclick',  () => box.textContent = 'Double clicked!');

document.getElementById('colorSelect').addEventListener('change', function (e) {
  document.body.style.background = e.target.value;
});

document.getElementById('typed').addEventListener('input', function (e) {
  document.getElementById('echo').textContent = 'You typed: ' + e.target.value;
});
// Other events: keydown, keyup, focus, blur, submit, mouseenter, mouseleave
