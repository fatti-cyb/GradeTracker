// ==============================
// GradeTrack Calculator
// ==============================

// Get saved courses
const courses = JSON.parse(localStorage.getItem("courses")) || [];
console.log(courses);

// GPA Display Elements
const gpaDisplay = document.getElementById("gpa");
const totalUnits = document.getElementById("totalUnits");
const qualityPoints = document.getElementById("qualityPoints");
const calculateBtn = document.getElementById("calculateBtn");

// Semester GPA Elements
const firstGPA = document.getElementById("firstGPA");
const secondGPA = document.getElementById("secondGPA");
const cgpa = document.getElementById("cgpa");

// ==============================
// Calculate Semester GPA
// ==============================
function calculateSemesterGPA(semester) {

    const semesterCourses = courses.filter(course => course.semester === semester);

    let units = 0;
    let points = 0;

    semesterCourses.forEach(course => {

        units += Number(course.unit);
        points += Number(course.unit) * Number(course.grade);

    });

    if (units === 0) {
        return 0;
    }

    return points / units;
}

// ==============================
// Calculate Overall GPA
// ==============================
function calculateGPA(saveHistory = false) {

    if (courses.length === 0) {

        gpaDisplay.textContent = "0.00";
        totalUnits.textContent = "0";
        qualityPoints.textContent = "0";
        firstGPA.textContent = "0.00";
        secondGPA.textContent = "0.00";
        cgpa.textContent = "0.00";

        return;
    }

    let units = 0;
    let points = 0;

    courses.forEach(course => {

        units += Number(course.unit);
        points += Number(course.unit) * Number(course.grade);

    });

    const gpa = points / units;

    // Display Overall GPA
    gpaDisplay.textContent = gpa.toFixed(2);
    totalUnits.textContent = units;
    qualityPoints.textContent = points;

    // Display Semester GPAs
    const firstSemester = calculateSemesterGPA("First Semester");
    const secondSemester = calculateSemesterGPA("Second Semester");

    firstGPA.textContent = firstSemester.toFixed(2);
    secondGPA.textContent = secondSemester.toFixed(2);

    // Display CGPA
    cgpa.textContent = gpa.toFixed(2);

    // Save GPA History
    if (saveHistory) {

        let history = JSON.parse(localStorage.getItem("gpaHistory")) || [];

        history.push({

            date: new Date().toLocaleString(),

            units: units,

            points: points,

            gpa: gpa.toFixed(2)

        });

        localStorage.setItem("gpaHistory", JSON.stringify(history));
        console.log(history);
        alert("GPA history saved successfully!");

    }

}

// ==============================
// Button Event
// ==============================
calculateBtn.addEventListener("click", function () {

    calculateGPA(true);

});

// ==============================
// Auto Calculate on Page Load
// ==============================
calculateGPA();