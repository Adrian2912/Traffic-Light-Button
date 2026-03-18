const colors = ["red", "yellow","green"];
document.getElementById("TrafficLight").style.backgroundColor = colors[0];
let timer = setInterval(changeColor, 10000), currentColor = 0;

function changeColor() {
    let btn = document.getElementById("TrafficLight");
    ++currentColor;
    btn.style.backgroundColor = colors[currentColor % 3];
}
