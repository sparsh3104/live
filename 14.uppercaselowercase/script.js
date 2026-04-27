function processText() {
  let text = document.getElementById("inputText").value;

  document.getElementById("reverse").innerText =
    "Reversed: " + text.split("").reverse().join("");

  document.getElementById("upper").innerText =
    "Uppercase: " + text.toUpperCase();

  document.getElementById("lower").innerText =
    "Lowercase: " + text.toLowerCase();

  document.getElementById("length").innerText =
    "Length: " + text.length;
}