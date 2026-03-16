document.getElementById("TrafficLight").style.backgroundColor = "rgb(255, 0, 0)";
let timer = setInterval(changeColor, 10000);
function changeColor() {
    let btn = document.getElementById("TrafficLight");
    if (btn.style.backgroundColor == "rgb(255, 0, 0)") {
        btn.style.backgroundColor = "rgb(255, 255, 0)";
    } else if (btn.style.backgroundColor == "rgb(255, 255, 0)") {
        btn.style.backgroundColor = "rgb(0, 255, 0)";
    } else {
        btn.style.backgroundColor = "rgb(255, 0, 0)";
    }
}

function press() {
    //clearInterval();
    changeColor();
}