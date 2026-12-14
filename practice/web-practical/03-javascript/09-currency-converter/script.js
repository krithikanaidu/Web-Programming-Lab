// TASK: Converter with 1 USD = 80 INR. Typing in either box updates the other (try 800).
// Edit this file only. Reload the browser after saving.

const RATE = 80;
const usd = document.getElementById('usd');
const inr = document.getElementById('inr');

usd.addEventListener('input', function () {
  inr.value = usd.value === '' ? '' : usd.value * RATE;
});
inr.addEventListener('input', function () {
  usd.value = inr.value === '' ? '' : (inr.value / RATE).toFixed(2);
});
// Check: 800 INR -> 10 USD,  10 USD -> 800 INR
