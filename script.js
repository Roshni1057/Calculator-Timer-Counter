let display = document.getElementById("display");

function appendValue(value){
    display.value += value;
}

function clearDisplay(){
    display.value = "";
}

function calculate(){
    display.value = eval(display.value);
}





let seconds = 0;
let minutes = 0;
let timer;

function updateTimer(){

    seconds++;

    if(seconds == 60){
        minutes++;
        seconds = 0;
    }

    let m = minutes < 10 ? "0" + minutes : minutes;
    let s = seconds < 10 ? "0" + seconds : seconds;

    document.getElementById("timer").innerHTML = `${m}:${s}`;
}

function startTimer(){

    if(!timer){
        timer = setInterval(updateTimer,1000);
    }
}

function stopTimer(){

    clearInterval(timer);
    timer = null;
}

function resetTimer(){

    clearInterval(timer);

    timer = null;
    seconds = 0;
    minutes = 0;

    document.getElementById("timer").innerHTML = "00:00";
}