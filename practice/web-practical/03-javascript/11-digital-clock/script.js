// TASK: PREDICTED: show live time using setInterval.
// Edit this file only. Reload the browser after saving.

function tick() {
  const now = new Date();
  document.getElementById('clock').textContent = now.toLocaleTimeString();
  document.getElementById('date').textContent = now.toDateString();
}
tick();                       // show immediately
setInterval(tick, 1000);      // then every 1000 ms
