
class Student {

    #subject1;
    #subject2;
    #subject3;
    #attendance;

    constructor(name, subject1, subject2, subject3, attendance) {

        if (!name || !name.trim()) {
            throw new Error("من فضلك أدخل اسم الطالب.");
        }

        this.name = name.trim();

        this.subject1 = subject1;
        this.subject2 = subject2;
        this.subject3 = subject3;
        this.attendance = attendance;
    }

    set subject1(value) {
        if (value === "" || value === null || value === undefined) {
            throw new Error("درجة المادة الأولى مطلوبة.");
        }

        const grade = Number(value);

        if (!Number.isFinite(grade) || grade < 0 || grade > 100) {
            throw new Error("درجة المادة الأولى يجب أن تكون بين 0 و100.");
        }

        this.#subject1 = grade;
    }

    get subject1() {
        return this.#subject1;
    }

    set subject2(value) {
        if (value === "" || value === null || value === undefined) {
            throw new Error("درجة المادة الثانية مطلوبة.");
        }

        const grade = Number(value);

        if (!Number.isFinite(grade) || grade < 0 || grade > 100) {
            throw new Error("درجة المادة الثانية يجب أن تكون بين 0 و100.");
        }

        this.#subject2 = grade;
    }

    get subject2() {
        return this.#subject2;
    }

    set subject3(value) {
        if (value === "" || value === null || value === undefined) {
            throw new Error("درجة المادة الثالثة مطلوبة.");
        }

        const grade = Number(value);

        if (!Number.isFinite(grade) || grade < 0 || grade > 100) {
            throw new Error("درجة المادة الثالثة يجب أن تكون بين 0 و100.");
        }

        this.#subject3 = grade;
    }

    get subject3() {
        return this.#subject3;
    }

    set attendance(value) {
        if (value === "" || value === null || value === undefined) {
            throw new Error("نسبة الحضور مطلوبة.");
        }

        const attendanceValue = Number(value);

        if (
            !Number.isFinite(attendanceValue) ||
            attendanceValue < 0 ||
            attendanceValue > 100
        ) {
            throw new Error("نسبة الحضور يجب أن تكون بين 0 و100.");
        }

        this.#attendance = attendanceValue;
    }

    get attendance() {
        return this.#attendance;
    }

    get average() {
        return (this.#subject1 + this.#subject2 + this.#subject3) / 3;
    }
}


// Students Array

const studentsList = [];


// Get HTML Elements

const studentNameInput = document.getElementById("studentName");
const subject1Input = document.getElementById("subject1");
const subject2Input = document.getElementById("subject2");
const subject3Input = document.getElementById("subject3");
const attendanceInput = document.getElementById("attendance");

const addStudentBtn = document.getElementById("addStudentBtn");
const mercyBtn = document.getElementById("mercyBtn");

const studentsContainer = document.getElementById("studentsList");
const errorMessage = document.getElementById("errorMessage");
const successMessage = document.getElementById("successMessage");
const mercyReport = document.getElementById("mercyReport");
const studentCount = document.getElementById("studentCount");


// Show Error

function showError(message) {

    errorMessage.textContent = message;
    errorMessage.hidden = false;

    successMessage.hidden = true;
}


// Show Success

function showSuccess(message) {

    successMessage.textContent = message;
    successMessage.hidden = false;

    errorMessage.hidden = true;
}


// Clear Inputs

function clearInputs() {

    studentNameInput.value = "";
    subject1Input.value = "";
    subject2Input.value = "";
    subject3Input.value = "";
    attendanceInput.value = "";
}


// Display Students

function displayStudents() {

    studentsContainer.innerHTML = "";

    if (studentsList.length === 0) {

        studentsContainer.textContent = "لم تتم إضافة أي طالب حتى الآن.";

        studentCount.textContent = "عدد الطلاب: 0";

        return;
    }

    studentsList.forEach((student, index) => {

        const studentItem = document.createElement("div");

        const studentTitle = document.createElement("h4");

        studentTitle.textContent = `${index + 1}. ${student.name}`;

        const details = document.createElement("p");

        details.textContent =
            `المادة الأولى: ${student.subject1} | ` +
            `المادة الثانية: ${student.subject2} | ` +
            `المادة الثالثة: ${student.subject3} | ` +
            `الحضور: ${student.attendance}% | ` +
            `المتوسط: ${student.average.toFixed(2)}`;

        studentItem.appendChild(studentTitle);
        studentItem.appendChild(details);

        studentsContainer.appendChild(studentItem);

        studentsContainer.appendChild(document.createElement("hr"));
    });

    studentCount.textContent = `عدد الطلاب: ${studentsList.length}`;
}


// Add Student

addStudentBtn.addEventListener("click", function() {

    try {

        const name = studentNameInput.value;
        const subject1 = subject1Input.value;
        const subject2 = subject2Input.value;
        const subject3 = subject3Input.value;
        const attendance = attendanceInput.value;

        const student = new Student(
            name,
            subject1,
            subject2,
            subject3,
            attendance
        );

        studentsList.push(student);

        displayStudents();

        clearInputs();

        showSuccess("تمت إضافة الطالب بنجاح.");

        mercyReport.innerHTML = `
            <p>تم تحديث قائمة الطلاب. اضغط على لجنة الرأفة لإنشاء تقرير جديد.</p>
        `;

    }

    catch (error) {

        showError(error.message);

    }

});


// Mercy Committee

mercyBtn.addEventListener("click", function() {

    const strugglingStudents = studentsList.filter(student => {

        return student.average >= 40 && student.average <= 49;

    });


    if (strugglingStudents.length === 0) {

        mercyReport.innerHTML = `
            <h4>تقرير لجنة الرأفة</h4>
            <p>لا يوجد طلاب متوسط درجاتهم بين 40 و49.</p>
            <p>عدد الطلاب المستحقين للرأفة: 0</p>
        `;

        return;
    }


    const updatedStudents = strugglingStudents.map(student => {

        return {
            name: student.name,
            oldAverage: student.average,
            newAverage: student.average + 5
        };

    });


    const totalAverage = updatedStudents.reduce((total, student) => {

        return total + student.newAverage;

    }, 0);


    const generalAverage = totalAverage / updatedStudents.length;


    mercyReport.innerHTML = `
        <h4>التقرير النهائي للجنة الرأفة</h4>

        <p>
            عدد الطلاب المستحقين للرأفة:
            ${updatedStudents.length}
        </p>

        <hr>

        <h4>أسماء الطلاب ونتائجهم:</h4>
    `;


    updatedStudents.forEach((student, index) => {

        const studentInfo = document.createElement("div");

        const name = document.createElement("h4");

        name.textContent = `${index + 1}. ${student.name}`;

        const oldGrade = document.createElement("p");

        oldGrade.textContent =
            `المتوسط قبل الرأفة: ${student.oldAverage.toFixed(2)}`;

        const newGrade = document.createElement("p");

        newGrade.textContent =
            `المتوسط بعد الرأفة: ${student.newAverage.toFixed(2)}`;

        studentInfo.appendChild(name);
        studentInfo.appendChild(oldGrade);
        studentInfo.appendChild(newGrade);

        mercyReport.appendChild(studentInfo);
        mercyReport.appendChild(document.createElement("hr"));

    });


    const finalAverage = document.createElement("h3");

    finalAverage.textContent =
        `المتوسط العام بعد الرأفة: ${generalAverage.toFixed(2)}`;

    mercyReport.appendChild(finalAverage);

});
