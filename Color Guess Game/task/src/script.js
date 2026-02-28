const colorText = document.getElementById("rgb-color");
const colorBox = document.querySelectorAll(".color-block");
const restartBtn = document.getElementById("restart");
const statusGame = document.getElementById("status");
let correctColor;

function generateColor() {
    const r = Math.floor(Math.random() * 256);
    const g = Math.floor(Math.random() * 256);
    const b = Math.floor(Math.random() * 256);
    return `rgb(${r}, ${g}, ${b})`;
}

function changeColor() {
    colorBox.forEach((block) => {
        block.style.backgroundColor = generateColor();
    })
    const randomIndex = Math.floor(Math.random() * colorBox.length);
    const randomBlock = colorBox[randomIndex];
    correctColor = randomBlock.style.backgroundColor;
    colorText.innerHTML = correctColor.toUpperCase();
}

function handleColorChange(event) {
    const clickedColor = event.target.style.backgroundColor;
    if (clickedColor === correctColor) {
        statusGame.innerHTML = "Correct!"
        colorBox.forEach((block) => {
            block.style.backgroundColor = correctColor;
        })
    } else {
        statusGame.innerHTML = "Try Again!";
        event.target.style.display = "none";
    }
}

function restart() {
    changeColor();
    statusGame.innerHTML = "Start Guessing!";
    colorBox.forEach((block) => {
        block.style.display = "";
    })
}

changeColor();
colorBox.forEach(block => block.addEventListener("click", handleColorChange))
restartBtn.addEventListener("click", restart);