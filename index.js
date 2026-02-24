const gridSize = 960;
const defaultSquaresPerSide = 16;
const etchGrid = document.getElementById('etch-grid');

etchGrid.style.width = `${gridSize}px`;
etchGrid.style.height = `${gridSize}px`;

function createGrid(squaresPerSide) {
    const squareSize = gridSize / squaresPerSide;
    const numTotalSquares = squaresPerSide ** 2;



    for(let i = 0; i < numTotalSquares; i++) {
        let newSquare = document.createElement("div");
        newSquare.classList.add('etch-square');
        newSquare.style.flex = `0 0 ${squareSize}px`;
        newSquare.style.margin = "0px";
        newSquare.style.border = "0px";
        newSquare.style.backgroundColor = 'green';
        newSquare.style.opacity = 0.1;

        etchGrid.appendChild(newSquare);
    }
}

createGrid(defaultSquaresPerSide);

document.addEventListener('mouseover', function(event) {
    const eventTarget = event.target;
    const currOpacity = parseFloat(eventTarget.style.opacity);

    const targetClasslist = Array.from(eventTarget.classList);
    if(!targetClasslist.includes('etch-square') || currOpacity >= 1) {
        return;
    }

    eventTarget.style.opacity = currOpacity + 0.1;
});