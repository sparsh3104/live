function addTask() {
  let input = document.getElementById("taskInput");
  if (!input.value.trim()) return;

  let li = document.createElement("li");
  li.innerHTML = `
    ${input.value}
    <button onclick="doneTask(this)">✔️</button>
    <button onclick="this.parentElement.remove()">❌</button>
  `;

  document.getElementById("pendingList").appendChild(li);
  input.value = "";
}

function doneTask(btn) {
  let li = btn.parentElement;
  li.style.textDecoration = "line-through";
  li.removeChild(li.querySelector("button")); // remove ✔️
  li.removeChild(li.querySelector("button")); // remove ❌
  document.getElementById("completedList").appendChild(li);
}