function gretting(){
    const d = new Date();
    const now = d.getHours();

    if(now>=3 && now<=11){
        return 'Chào buổi sáng'
    } else if(now>11 && now<18){
        return 'Chào buổi chiều'
    } else{
        return 'Chào buổi tối'
    }
}

setInterval(clock, 1000);
function clock(){
    let time = new Date();
    let hour = time.getHours();
    let min = time.getMinutes();
    let sec = time.getSeconds();

    hour = hour < 10 ? "0" + hour : hour;
    min = min < 10 ? "0" + min : min;
    sec = sec < 10 ? "0" + sec : sec;

    const currentTime = hour+':'+min+':'+sec;

    const clockIcon = document.createElement('span');
    clockIcon.className = "material-symbols-outlined";
    clockIcon.textContent = 'alarm';
    document.getElementById('clock').innerText = currentTime;
    document.getElementById('clock').appendChild(clockIcon);
}

document.getElementById('greeting').innerText = gretting() ;
clock();
setInterval(clock, 1000);
