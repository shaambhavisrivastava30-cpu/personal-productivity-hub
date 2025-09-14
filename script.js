async function addNote() {
  const input = document.getElementById("noteInput");
  const note = input.value;
  if (!note) return;
  await fetch("/api/note", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ note })
  });
  input.value = "";
  loadNotes();
}

async function loadNotes() {
  const res = await fetch("/api/note");
  const notes = await res.json();
  const list = document.getElementById("noteList");
  if (list) {
    list.innerHTML = "";
    notes.forEach(n => {
      const li = document.createElement("li");
      li.textContent = n;
      list.appendChild(li);
    });
  }
}

// PROGRESS
let progressTasks = [];

function addProgressTask() {
  const input = document.getElementById("taskInputP");
  const task = input.value;
  if (!task) return;
  progressTasks.push({ task, done: false });
  input.value = "";
  renderProgress();
}

function toggleTask(index) {
  progressTasks[index].done = !progressTasks[index].done;
  renderProgress();
}

function renderProgress() {
  const list = document.getElementById("progressList");
  const bar = document.getElementById("progressBar");
  if (list && bar) {
    list.innerHTML = "";
    let doneCount = 0;
    progressTasks.forEach((t, i) => {
      const li = document.createElement("li");
      li.textContent = t.task + (t.done ? " ✅" : "");
      li.style.cursor = "pointer";
      li.onclick = () => toggleTask(i);
      list.appendChild(li);
      if (t.done) doneCount++;
    });
    const percent = progressTasks.length ? (doneCount / progressTasks.length) * 100 : 0;
    bar.style.width = percent + "%";
  }
}

// CONTACT
async function sendContact(event) {
  event.preventDefault();
  const name = document.getElementById("name").value;
  const message = document.getElementById("message").value;
  await fetch("/api/contact", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ name, message })
  });
  document.getElementById("contactStatus").textContent = "✅ Message sent!";
}
