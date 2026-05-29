const initialInterns = [
    { name: "Ezekiel", score: 88 },
    { name: "Adewole", score: 74 },
    { name: "Amara", score: 92 },
    { name: "Abdulhafiz", score: 81 }
];


let interns = [...initialInterns];


const dataList = document.getElementById('data-list');
const statsBox = document.getElementById('stats-box');


const displayInterns = (dataArray) => {
    dataList.innerHTML = ''; // Clear previous view

    dataArray.forEach((intern) => {
        const li = document.createElement('li');
        li.innerHTML = `<span><strong>${intern.name}</strong></span> <span>Score: ${intern.score}</span>`;
        dataList.appendChild(li);
    });
};


document.getElementById('btn-map').addEventListener('click', () => {
    interns = interns.map(intern => ({
        ...intern,
        score: intern.score + 10 > 100 ? 100 : intern.score + 10 // score cap at 100
    }));
    displayInterns(interns);
});


document.getElementById('btn-filter').addEventListener('click', () => {
    const highScorers = interns.filter(intern => intern.score >= 85);
    displayInterns(highScorers);
});


document.getElementById('btn-reduce').addEventListener('click', () => {
    const totalScore = interns.reduce((accumulator, currentIntern) => {
        return accumulator + currentIntern.score;
    }, 0);

    statsBox.innerText = `Total Combined Score: ${totalScore}`;
});


document.getElementById('btn-splice').addEventListener('click', () => {
    if (interns.length > 0) {
        // Removes 1 item starting from the last index
        interns.splice(interns.length - 1, 1);
        displayInterns(interns);
    } else {
        alert("No more interns left to splice!");
    }
});

// Reset Functionality
document.getElementById('btn-reset').addEventListener('click', () => {
    interns = [...initialInterns];
    statsBox.innerText = 'Total Score: N/A';
    displayInterns(interns);
});

// Initial run to populate screen on page load
displayInterns(interns);