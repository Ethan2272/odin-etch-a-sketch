const gridSize = 960;
const defaultSquaresPerSide = 16;
const maxSquaresPerSide = 100;
const minSquaresPerSide = 1;
const etchGrid = document.getElementById('etch-grid');
const generateButton = document.getElementById('generate-button');

etchGrid.style.width = `${gridSize}px`;
etchGrid.style.height = `${gridSize}px`;

function createGrid(squaresPerSide) {
    const squareSize = gridSize / squaresPerSide;
    const numTotalSquares = squaresPerSide ** 2;
    const existingSquares = Array.from(etchGrid.children);

    existingSquares.forEach(function(curr) {
        etchGrid.removeChild(curr);
    });

    for(let i = 0; i < numTotalSquares; i++) {
        let newSquare = document.createElement("div");
        let redVal = Math.floor(Math.random() * 255);
        let greenVal = Math.floor(Math.random() * 255);
        let blueVal = Math.floor(Math.random() * 255);

        newSquare.classList.add('etch-square');
        newSquare.style.flex = `0 0 ${squareSize}px`;
        newSquare.style.margin = "0px";
        newSquare.style.border = "0px";
        newSquare.style.backgroundColor = `rgb(${redVal},${greenVal},${blueVal})`;
        newSquare.style.opacity = 0.1;

        etchGrid.appendChild(newSquare);
    }
}

createGrid(defaultSquaresPerSide);

generateButton.addEventListener('click', function() {
    const userInput = prompt("Enter the number of squares to generate");
    const numRequestedSquares = parseInt(userInput);
    if(Number.isNaN(numRequestedSquares) || numRequestedSquares < minSquaresPerSide || numRequestedSquares > maxSquaresPerSide) {
        alert(`Enter a valid number between ${minSquaresPerSide} and ${maxSquaresPerSide}`);
        return;
    }

    createGrid(numRequestedSquares);
});

document.addEventListener('mouseover', function(event) {
    const eventTarget = event.target;
    const currOpacity = parseFloat(eventTarget.style.opacity);

    const targetClasslist = Array.from(eventTarget.classList);
    if(!targetClasslist.includes('etch-square') || currOpacity >= 1) {
        return;
    }

    eventTarget.style.opacity = currOpacity + 0.1;
});