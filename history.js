// ==============================
// GradeTrack History
// ==============================

const historyTable = document.getElementById("historyTable");

// Get saved GPA history
const history = JSON.parse(localStorage.getItem("gpaHistory")) || [];
console.log(history);
// No history available
if (history.length === 0) {

    historyTable.innerHTML = `
        <tr>
            <td colspan="4">No GPA history available.</td>
        </tr>
    `;

} else {

    // Show newest records first
    history.slice().reverse().forEach(record => {

        historyTable.innerHTML += `
            <tr>

                <td>${record.date}</td>

                <td>${record.units}</td>

                <td>${record.points}</td>

                <td>${record.gpa}</td>

            </tr>
        `;

    });

}