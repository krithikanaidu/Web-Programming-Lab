// document.getElementById('id')
// document.querySelector('.class')
// document.querySelectorAll('li')
// el.textContent = 'text';
// el.innerHTML = '<b>bold</b>';
// el.value
// el.style.color = 'red';
// el.classList.add('x'); el.classList.remove('x');
// el.classList.toggle('x');

function calc(op) {
  const a = parseFloat(document.getElementById("n1").value);
  const b = parseFloat(document.getElementById("n2").value);
  console.log("A:", document.getElementById("n1").value);
  console.log("B:", document.getElementById("n2").value);
  console.log("Parsed A:", a);
  console.log("Parsed B:", b);
  let r;
  if (isNaN(a) || isNaN(b)) {
    r = "Enter valid numbers";
  } else if (op === "+") r = a + b;
  else if (op === "-") r = a - b;
  else if (op === "*") r = a * b;
  else if (op === "/") r = b === 0 ? "Cannot Divide by 0" : a / b;
  document.getElementById("result").textContent = "Result: " + r;
}

document.getElementById('btn').addEventListener('click', function () {
    const m = document.getElementById('msg');
    m.style.display = (m.style.display === 'none') ? 'block' : 'none';
});

