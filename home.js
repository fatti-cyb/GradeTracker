// ==============================
// GradeTrack Dashboard
// ==============================

// Get saved courses
const courses = JSON.parse(localStorage.getItem("courses")) || [];

// Dashboard Elements
const dashboardGPA = document.getElementById("dashboardGPA");
const dashboardCGPA = document.getElementById("dashboardCGPA");
const dashboardCourses = document.getElementById("dashboardCourses");
const dashboardUnits = document.getElementById("dashboardUnits");

// Academic Standing
const standingTitle = document.getElementById("standingTitle");
const standingMessage = document.getElementById("standingMessage");

// Recent Courses
const recentCourses = document.getElementById("recentCourses");

// GPA Chart
const chartCanvas = document.getElementById("gpaChart");

// ==============================
// Calculate GPA
// ==============================

let totalUnits = 0;
let totalPoints = 0;

courses.forEach(course => {

    totalUnits += Number(course.unit);
    totalPoints += Number(course.unit) * Number(course.grade);

});

let gpa = 0;

if (totalUnits > 0) {
    gpa = totalPoints / totalUnits;
}

// ==============================
// Dashboard
// ==============================

if (dashboardGPA) dashboardGPA.textContent = gpa.toFixed(2);

if (dashboardCGPA) dashboardCGPA.textContent = gpa.toFixed(2);

if (dashboardCourses) dashboardCourses.textContent = courses.length;

if (dashboardUnits) dashboardUnits.textContent = totalUnits;

// ==============================
// Academic Standing
// ==============================

if (standingTitle && standingMessage) {

    if (courses.length === 0) {

        standingTitle.textContent = "Not Available";
        standingTitle.style.color = "#2563eb";

        standingMessage.textContent =
            "Add courses and calculate your GPA to see your academic standing.";

    }

    else if (gpa >= 4.50) {

        standingTitle.textContent = "🥇 First Class";
        standingTitle.style.color = "green";

        standingMessage.textContent =
            "Outstanding performance. Keep it up!";

    }

    else if (gpa >= 3.50) {

        standingTitle.textContent = "🥈 Second Class Upper";
        standingTitle.style.color = "#2563eb";

        standingMessage.textContent =
            "Very good performance. You're close to First Class.";

    }

    else if (gpa >= 2.40) {

        standingTitle.textContent = "🥉 Second Class Lower";
        standingTitle.style.color = "orange";

        standingMessage.textContent =
            "Good performance. Keep improving.";

    }

    else if (gpa >= 1.50) {

        standingTitle.textContent = "Third Class";
        standingTitle.style.color = "#d97706";

        standingMessage.textContent =
            "Fair performance. More effort can improve your GPA.";

    }

    else if (gpa >= 1.00) {

        standingTitle.textContent = "Pass";
        standingTitle.style.color = "#ca8a04";

        standingMessage.textContent =
            "You passed, but there's room for improvement.";

    }

    else {

        standingTitle.textContent = "⚠️ Probation";
        standingTitle.style.color = "red";

        standingMessage.textContent =
            "Your GPA is below the minimum requirement.";

    }

}

// ==============================
// Recent Courses
// ==============================

if (recentCourses) {

    recentCourses.innerHTML = "";

    if (courses.length === 0) {

        recentCourses.innerHTML = `
        <tr>
            <td colspan="4">No courses added yet.</td>
        </tr>
        `;

    }

    else {

        const latestCourses = courses.slice(-5).reverse();

        latestCourses.forEach(course => {

            let gradeLetter = "";

            switch (Number(course.grade)) {

                case 5:
                    gradeLetter = "A";
                    break;

                case 4:
                    gradeLetter = "B";
                    break;

                case 3:
                    gradeLetter = "C";
                    break;

                case 2:
                    gradeLetter = "D";
                    break;

                case 1:
                    gradeLetter = "E";
                    break;

                default:
                    gradeLetter = "F";

            }

            recentCourses.innerHTML += `
            <tr>

                <td>${course.code}</td>

                <td>${course.title}</td>

                <td>${course.unit}</td>

                <td>${gradeLetter}</td>

            </tr>
            `;

        });

    }

}

// ==============================
// GPA Progress Chart
// ==============================

if (chartCanvas) {

    function semesterGPA(semester) {

        const semesterCourses = courses.filter(course =>
            course.semester === semester
        );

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

    const firstSemester = semesterGPA("First Semester");
    const secondSemester = semesterGPA("Second Semester");

    new Chart(chartCanvas, {

        type: "bar",

        data: {

            labels: [

                "First Semester",
                "Second Semester",
                "CGPA"

            ],

            datasets: [{

                label: "GPA",

                data: [

                    firstSemester.toFixed(2),
                    secondSemester.toFixed(2),
                    gpa.toFixed(2)

                ],

                backgroundColor: [

                    "#2563eb",
                    "#10b981",
                    "#f59e0b"

                ],

                borderRadius: 10

            }]

        },

        options: {

            responsive: true,

            plugins: {

                legend: {

                    display: false

                }

            },

            scales: {

                y: {

                    beginAtZero: true,

                    max: 5

                }

            }

        }

    });

}