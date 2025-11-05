const gridSizeInput = document.getElementById('gridSize');


function createGrid(size) {
    const container = document.getElementById('canvasContainer');
    container.innerHTML = '';
    const cellSize = 400 / size;
    for (let i = 0; i < size * size; i++) {
        const cell = document.createElement('div');
        cell.classList.add('grid-cell');
        cell.style.width = `${cellSize}px`;
        cell.style.height = `${cellSize}px`;
        cell.style.border = '1px solid #ccc';
        cell.style.boxSizing = 'border-box';
        container.appendChild(cell);
        cell.addEventListener('mouseover', () => {
            if (document.getElementById('colorSwitch').checked) {
                cell.style.backgroundColor = getRandomColor();
            }
            else {
                cell.style.backgroundColor = '#000';
            }
        });
    }

}

createGrid(gridSizeInput.value);

gridSizeInput.addEventListener('change', () => {
    const newSize = parseInt(gridSizeInput.value);
    const sizeResult = document.getElementById('gridSizeValue');
    sizeResult.textContent = `${newSize} x ${newSize}`;
    createGrid(newSize);
});

function getRandomColor() {
    const letters = '0123456789ABCDER';
    let color = '#';
    for (let i = 0; i < 6; i++) {
        color += letters[Math.floor(Math.random() * 16)];
    }
    return color;
}



document.getElementById('clear').addEventListener('click', () => {
    const cells = document.querySelectorAll('.grid-cell');
    cells.forEach(cell => {
        cell.style.backgroundColor = '#fff';
    });
});