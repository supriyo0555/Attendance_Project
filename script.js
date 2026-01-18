let students = JSON.parse(localStorage.getItem("students")) || [];
let deleteIndex = null;

const studentList = document.getElementById("studentList");
const modal = document.getElementById("modal");
const confirmDeleteBtn = document.getElementById("confirmDelete");

/* Render students */
function renderStudents() {
    studentList.innerHTML = "";

    students.forEach((student, index) => {
        const row = document.createElement("tr");

        row.innerHTML = `
            <td>${index + 1}</td>
            <td>${student.name}</td>
            <td class="status ${student.present ? "present" : "absent"}">
                ${student.present ? "Present" : "Absent"}
            </td>
            <td>
                <button onclick="toggleAttendance(${index})">Toggle</button>
                <button onclick="openModal(${index})">Delete</button>
            </td>
        `;

        studentList.appendChild(row);
    });

    localStorage.setItem("students", JSON.stringify(students));
}

/* Add student */
function addStudent() {
    const nameInput = document.getElementById("name");
    const name = nameInput.value.trim();

    if (name === "") {
        alert("Please enter student name");
        return;
    }

    students.push({
        name: name,
        present: false
    });

    nameInput.value = "";
    renderStudents();
}

/* Toggle attendance */
function toggleAttendance(index) {
    students[index].present = !students[index].present;
    renderStudents();
}

/* Modal controls */
function openModal(index) {
    deleteIndex = index;
    modal.style.display = "flex";
    modal.setAttribute("aria-hidden", "false");
}

function closeModal() {
    modal.style.display = "none";
    modal.setAttribute("aria-hidden", "true");
}

/* Confirm delete */
confirmDeleteBtn.addEventListener("click", () => {
    if (deleteIndex !== null) {
        students.splice(deleteIndex, 1);
        deleteIndex = null;
        renderStudents();
        closeModal();
    }
});

/* Initial render */
renderStudents();
