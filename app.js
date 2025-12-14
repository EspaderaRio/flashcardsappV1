import { db } from "./db.js";

const content = document.getElementById("content");
const addSubjectBtn = document.getElementById("addSubjectBtn");

addSubjectBtn.addEventListener("click", async () => {
  const name = prompt("Enter subject name:");
  if (!name) return;

  const subject = {
    id: crypto.randomUUID(),
    name,
    createdAt: Date.now()
  };

  await db.put("subjects", subject);
  loadSubjects();
});

async function loadSubjects() {
  content.innerHTML = "";
  const subjects = await db.getAll("subjects");

  if (subjects.length === 0) {
    content.innerHTML = "<p>No subjects yet.</p>";
    return;
  }

  subjects.forEach(sub => {
    const div = document.createElement("div");
    div.className = "card";
    div.textContent = sub.name;
    content.appendChild(div);
  });
}

loadSubjects();

if ("serviceWorker" in navigator) {
  navigator.serviceWorker.register("./service-worker.js");
}

