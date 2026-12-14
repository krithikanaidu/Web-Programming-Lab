// TASK: Zoom button makes the image placeholder bigger each click.
// Edit this file only. Reload the browser after saving.

let size = 150;
const box = document.getElementById('box');

function update() {
  box.style.width = size + 'px';
  box.style.height = size + 'px';
}
function zoomIn()  { size += 30; update(); }
function zoomOut() { if (size > 60) size -= 30; update(); }
function reset()   { size = 150; update(); }

// With a real image: <img id="box" src="pic.jpg" width="150"> and set box.width = size;
