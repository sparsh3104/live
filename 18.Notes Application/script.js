const input = document.getElementById("noteInput");
const addBtn = document.getElementById("addBtn");
const notesList = document.getElementById("notesList");

// Load notes from localStorage
let notes = JSON.parse(localStorage.getItem("notes")) || [];

// Display notes
function renderNotes() {
  notesList.innerHTML = "";

  notes.forEach((note, index) => {
    const li = document.createElement("li");

    li.innerHTML = `
      <span>${note}</span>
      <button class="delete" onclick="deleteNote(${index})">X</button>
    `;

    notesList.appendChild(li);
  });
}

// Add note
addBtn.addEventListener("click", () => {
  const value = input.value.trim();

  if (value === "") return;

  notes.push(value);
  localStorage.setItem("notes", JSON.stringify(notes));

  input.value = "";
  renderNotes();
});

// Delete note
function deleteNote(index) {
  notes.splice(index, 1);
  localStorage.setItem("notes", JSON.stringify(notes));
  renderNotes();
}

// Initial load
renderNotes();