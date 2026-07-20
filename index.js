const form = document.getElementById("courseForm");
const table = document.getElementById("courseTable");
const submitBtn = document.getElementById("submitBtn");
const searchCourse = document.getElementById("searchCourse");

let courses = JSON.parse(localStorage.getItem("courses")) || [];
let editIndex = -1;

// Display saved courses when page loads
displayCourses();

// =========================
// Add or Update Course
// =========================
form.addEventListener("submit", function (e) {

    e.preventDefault();

    const code = document.getElementById("courseCode").value.trim();
    const title = document.getElementById("courseTitle").value.trim();
    const unit = Number(document.getElementById("creditUnit").value);
    const semester = document.getElementById("semester").value;
    const grade = document.getElementById("grade").value;

    if (unit <= 0) {
        alert("Credit Unit must be greater than zero.");
        return;
    }

    // Prevent duplicate course codes
    const existingCourse = courses.find((course, index) => {

        if (editIndex === index) {
            return false;
        }

        return course.code.toLowerCase() === code.toLowerCase();

    });

    if (existingCourse) {
        alert("A course with this code already exists.");
        return;
    }

    const course = {
        code,
        title,
        unit,
        semester,
        grade
    };

    if (editIndex === -1) {

        courses.push(course);

    } else {

        courses[editIndex] = course;
        editIndex = -1;

    }

    localStorage.setItem("courses", JSON.stringify(courses));

    displayCourses();

    form.reset();

    submitBtn.innerHTML = `
        <i class="fa-solid fa-plus"></i>
        Add Course
    `;

});

// =========================
// Display Courses
// =========================
function displayCourses(courseList = courses) {

    table.innerHTML = "";

    if (courseList.length === 0) {

        table.innerHTML = `
        <tr>
            <td colspan="6">No courses available.</td>
        </tr>
        `;

        return;
    }

    courseList.forEach(course => {

        let letterGrade = "";

        switch (Number(course.grade)) {

            case 5:
                letterGrade = "A";
                break;

            case 4:
                letterGrade = "B";
                break;

            case 3:
                letterGrade = "C";
                break;

            case 2:
                letterGrade = "D";
                break;

            case 1:
                letterGrade = "E";
                break;

            default:
                letterGrade = "F";
        }

        const originalIndex = courses.indexOf(course);

        table.innerHTML += `
        <tr>

            <td>${course.code}</td>

            <td>${course.title}</td>

            <td>${course.unit}</td>

            <td>${course.semester}</td>

            <td>${letterGrade}</td>

            <td>

                <button class="edit-btn" onclick="editCourse(${originalIndex})">
                    <i class="fa-solid fa-pen"></i>
                </button>

                <button class="delete-btn" onclick="deleteCourse(${originalIndex})">
                    <i class="fa-solid fa-trash"></i>
                </button>

            </td>

        </tr>
        `;

    });

}

// =========================
// Delete Course
// =========================
function deleteCourse(index) {

    if (!confirm("Are you sure you want to delete this course?")) {
        return;
    }

    courses.splice(index, 1);

    localStorage.setItem("courses", JSON.stringify(courses));

    displayCourses();

}

// =========================
// Edit Course
// =========================
function editCourse(index) {

    const course = courses[index];

    document.getElementById("courseCode").value = course.code;
    document.getElementById("courseTitle").value = course.title;
    document.getElementById("creditUnit").value = course.unit;
    document.getElementById("semester").value = course.semester;
    document.getElementById("grade").value = course.grade;

    editIndex = index;

    submitBtn.innerHTML = `
        <i class="fa-solid fa-pen"></i>
        Update Course
    `;

}

// =========================
// Search Courses
// =========================
if (searchCourse) {

    searchCourse.addEventListener("input", function () {

        const keyword = this.value.toLowerCase();

        const filteredCourses = courses.filter(course =>

            course.code.toLowerCase().includes(keyword) ||
            course.title.toLowerCase().includes(keyword)

        );

        displayCourses(filteredCourses);

    });

}