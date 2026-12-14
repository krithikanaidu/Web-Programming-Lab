// TASK: PREDICTED: reverse, palindrome check, vowel count, uppercase.
// Edit this file only. Reload the browser after saving.

function run() {
  const s = document.getElementById('s').value;
  const rev = s.split('').reverse().join('');
  const vowels = (s.match(/[aeiou]/gi) || []).length;
  const isPal = s.toLowerCase() === rev.toLowerCase() && s !== '';
  document.getElementById('result').innerHTML =
    'Reversed: ' + rev + '<br>Uppercase: ' + s.toUpperCase() +
    '<br>Vowels: ' + vowels + '<br>Palindrome: ' + (isPal ? 'Yes' : 'No');
}
