let questions = JSON.parse(localStorage.getItem("quizQuestions")) || [
  {
    title: "What does HTML stand for?",
    choiceA: "A",
    choiceB: "B",
    choiceC: "C",
    choiceD: "Hypertext Markup Language",
    correct: "D",
  },
  {
    title: "What does CSS stand for?",
    choiceA: "A",
    choiceB: "B",
    choiceC: "Cascading Style Sheets",
    choiceD: "D",
    correct: "C",
  },
  {
    title: "What does JS stand for?",
    choiceA: "A",
    choiceB: "B",
    choiceC: "Javascript",
    choiceD: "D",
    correct: "C",
  },
];

let editIndex = null; // Tracks which question is being edited (-1 means adding new)

const modal = document.getElementById("modal");

function renderQuestions() {
  const list = document.getElementById("questionsList");
  list.innerHTML = "";

  questions.forEach((q, index) => {
    const item = document.createElement("div");
    item.style =
      "background: white; margin-bottom: 10px; padding: 15px; border-radius: 20px; display: flex; justify-content: space-between; align-items: center; box-shadow: 0 2px 4px rgba(0,0,0,0.1);";

    item.innerHTML = `
            <span>${q.title}</span>
            <div>
                <span onclick="openModal(${index})" style="cursor:pointer; color: cyan; margin-right: 15px;">✎</span>
                <span onclick="deleteQuestion(${index})" style="cursor:pointer; color: red;">🗑</span>
            </div>
        `;
    list.appendChild(item);
  });
  localStorage.setItem("quizQuestions", JSON.stringify(questions));
}

function openModal(index = null) {
  editIndex = index;
  const saveBtn = document.getElementById("saveBtn");
  const modalTitle = document.getElementById("modalTitle");

  if (index !== null) {
    // Prepare UI for EDITING
    const q = questions[index];
    document.getElementById("qTitle").value = q.title;
    document.getElementById("qA").value = q.choiceA;
    document.getElementById("qB").value = q.choiceB;
    document.getElementById("qC").value = q.choiceC;
    document.getElementById("qD").value = q.choiceD;
    document.getElementById("qCorrect").value = q.correct;

    modalTitle.innerText = "Edit question";
    saveBtn.innerText = "Save Changes";
  } else {
    // Prepare UI for ADDING
    clearForm();
    modalTitle.innerText = "Create new question";
    saveBtn.innerText = "Create";
  }
  modal.style.display = "flex";
}

function closeModal() {
  modal.style.display = "none";
}

function saveData() {
  const newQ = {
    title: document.getElementById("qTitle").value,
    choiceA: document.getElementById("qA").value,
    choiceB: document.getElementById("qB").value,
    choiceC: document.getElementById("qC").value,
    choiceD: document.getElementById("qD").value,
    correct: document.getElementById("qCorrect").value.toUpperCase(),
  };

  if (editIndex !== null) {
    questions[editIndex] = newQ; // Update existing
  } else {
    questions.push(newQ); // Add new
  }

  renderQuestions();
  closeModal();
}

function deleteQuestion(index) {
  if (confirm("Delete this question?")) {
    questions.splice(index, 1);
    renderQuestions();
  }
}

function clearForm() {
  document.getElementById("qTitle").value = "";
  document.getElementById("qA").value = "";
  document.getElementById("qB").value = "";
  document.getElementById("qC").value = "";
  document.getElementById("qD").value = "";
  document.getElementById("qCorrect").value = "";
}

// Initial Load
renderQuestions();
