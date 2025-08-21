const canvas = document.getElementById("canvas");
const ctx = canvas.getContext("2d");

canvas.width = window.innerWidth - 50;
canvas.height = window.innerHeight - 150;

let painting = false;
let brushSize = 5;
let brushColor = "#000000";

// Start drawing
function startPosition(e) {
  painting = true;
  draw(e);
}

// Stop drawing
function endPosition() {
  painting = false;
  ctx.beginPath();
}

// Draw function
function draw(e) {
  if (!painting) return;

  ctx.lineWidth = brushSize;
  ctx.lineCap = "round";
  ctx.strokeStyle = brushColor;

  ctx.lineTo(e.clientX - canvas.offsetLeft, e.clientY - canvas.offsetTop);
  ctx.stroke();
  ctx.beginPath();
  ctx.moveTo(e.clientX - canvas.offsetLeft, e.clientY - canvas.offsetTop);
}

// Event listeners
canvas.addEventListener("mousedown", startPosition);
canvas.addEventListener("mouseup", endPosition);
canvas.addEventListener("mousemove", draw);

// Controls
document.getElementById("size").addEventListener("input", (e) => {
  brushSize = e.target.value;
});

document.getElementById("color").addEventListener("input", (e) => {
  brushColor = e.target.value;
});

document.getElementById("clear").addEventListener("click", () => {
  ctx.clearRect(0, 0, canvas.width, canvas.height);
});
