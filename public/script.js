const API_URL = "/api/students";

// Page elements
const form = document.getElementById("studentForm");
const idInput = document.getElementById("id");
const nameInput = document.getElementById("name");
const emailInput = document.getElementById("email");
const ageInput = document.getElementById("age");
const submitBtn = document.getElementById("submitBtn");
const cancelBtn = document.getElementById("cancelBtn");
const message = document.getElementById("message");
const studentList = document.getElementById("studentList");

// Show a message (green for success, red for errors)
function showMessage(text, isError = false) {
    message.textContent = text;
    message.style.color = isError ? "#e74c3c" : "#27ae60";
    setTimeout(() => (message.textContent = ""), 3000);
}

// Load and display all students
async function loadStudents() {
    try {
        const res = await fetch(API_URL);
        if (!res.ok) throw new Error("Failed to load students");
        const students = await res.json();
        renderStudents(students);
    } catch (err) {
        studentList.textContent = "Could not load students.";
        showMessage(err.message, true);
    }
}

// Build the student list
function renderStudents(students) {
    studentList.innerHTML = "";

    if (students.length === 0) {
        studentList.textContent = "No students yet.";
        return;
    }

    students.forEach((student) => {
        const item = document.createElement("div");
        item.className = "student-item";

        const info = document.createElement("span");
        info.textContent = `${student.name} (${student.email}) - Age ${student.age}`;

        const actions = document.createElement("div");

        const editBtn = document.createElement("button");
        editBtn.textContent = "Edit";
        editBtn.addEventListener("click", () => startEdit(student));

        const deleteBtn = document.createElement("button");
        deleteBtn.textContent = "Delete";
        deleteBtn.className = "delete-btn";
        deleteBtn.addEventListener("click", () => deleteStudent(student.id));

        actions.append(editBtn, deleteBtn);
        item.append(info, actions);
        studentList.appendChild(item);
    });
}

// Add or update a student when the form is submitted
form.addEventListener("submit", async (e) => {
    e.preventDefault();

    const student = {
        name: nameInput.value.trim(),
        email: emailInput.value.trim(),
        age: Number(ageInput.value),
    };

    const id = idInput.value;
    const url = id ? `${API_URL}/${id}` : API_URL;
    const method = id ? "PUT" : "POST";

    try {
        const res = await fetch(url, {
            method,
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify(student),
        });
        if (!res.ok) throw new Error("Failed to save student");

        showMessage(id ? "Student updated!" : "Student added!");
        resetForm();
        loadStudents();
    } catch (err) {
        showMessage(err.message, true);
    }
});

// Fill the form with a student's details for editing
function startEdit(student) {
    idInput.value = student.id;
    nameInput.value = student.name;
    emailInput.value = student.email;
    ageInput.value = student.age;
    submitBtn.textContent = "Update Student";
    cancelBtn.hidden = false;
    nameInput.focus();
}

// Delete a student
async function deleteStudent(id) {
    if (!confirm("Are you sure you want to delete this student?")) return;

    try {
        const res = await fetch(`${API_URL}/${id}`, { method: "DELETE" });
        if (!res.ok) throw new Error("Failed to delete student");

        showMessage("Student deleted!");
        if (idInput.value == id) resetForm();
        loadStudents();
    } catch (err) {
        showMessage(err.message, true);
    }
}

// Clear the form and leave edit mode
function resetForm() {
    form.reset();
    idInput.value = "";
    submitBtn.textContent = "Add Student";
    cancelBtn.hidden = true;
}

cancelBtn.addEventListener("click", resetForm);

// Load students when the page opens
loadStudents();