function setup() {
  createCanvas(600, 400);
  background(220);
}

function draw() {
  // Only draw when mouse is pressed AND inside the canvas
  if (mouseIsPressed && mouseX >= 0 && mouseX <= width && mouseY >= 0 && mouseY <= height) {
    ellipse(mouseX, mouseY, 20, 20); // brush dot
  }
}
