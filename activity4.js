
var numbers = [1,2,3,4,5,6,7,8,9,10];
var stopped = true;
var t;
var box;


function change() {
    var random = Math.floor(Math.random() * 10);
    box.innerHTML = numbers[random];
}


function stopStart() {
    if (stopped) {
        stopped = false;
        t = setInterval(change, 100); 
    } else {
        clearInterval(t);
        stopped = true;
    }
}

window.onload = function () {
    box = document.getElementById("number");
    stopStart();
};