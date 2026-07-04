let hr = 0;
let min = 0;
let sec = 0;
let ms = 0;

let timer = null;

const display = document.getElementById("display");
const lapList = document.getElementById("lapList");

function stopwatch(){

    ms++;

    if(ms == 100){
        ms = 0;
        sec++;
    }

    if(sec == 60){
        sec = 0;
        min++;
    }

    if(min == 60){
        min = 0;
        hr++;
    }

    let h = hr < 10 ? "0"+hr : hr;
    let m = min < 10 ? "0"+min : min;
    let s = sec < 10 ? "0"+sec : sec;
    let milli = ms < 10 ? "00"+ms : ms < 100 ? "0"+ms : ms;

    display.innerHTML = `${h} : ${m} : ${s} : ${milli}`;

}

document.getElementById("start").onclick = function(){

    if(timer !== null){
        clearInterval(timer);
    }

    timer = setInterval(stopwatch,10);

}

document.getElementById("pause").onclick = function(){

    clearInterval(timer);

}

document.getElementById("reset").onclick = function(){

    clearInterval(timer);

    hr = 0;
    min = 0;
    sec = 0;
    ms = 0;

    display.innerHTML = "00 : 00 : 00 : 000";

    lapList.innerHTML = "";

}

document.getElementById("lap").onclick = function(){

    if(hr==0 && min==0 && sec==0 && ms==0){
        return;
    }

    let li = document.createElement("li");

    li.innerHTML = display.innerHTML;

    lapList.appendChild(li);

}