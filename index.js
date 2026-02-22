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
        newSquare.style.flex = `0 0 ${squareSize}px`;
        newSquare.style.margin = "0px";
        newSquare.style.border = "0px";
        newSquare.style.backgroundColor = 'green';

        etchGrid.appendChild(newSquare);
    }
}

createGrid(defaultSquaresPerSide);