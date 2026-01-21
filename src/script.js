// 1. Calculator Logic
function calculatePace() {
    var distance = parseFloat(document.getElementById("distance").value);
    var minutes = parseFloat(document.getElementById("minutes").value || 0);
    var seconds = parseFloat(document.getElementById("seconds").value || 0);

    var totalSeconds = (minutes * 60) + seconds;

    if (!distance || distance <= 0) {
        document.getElementById("pace_result").innerHTML = "Please enter distance.";
        return;
    }
    if (totalSeconds <= 0) {
        document.getElementById("pace_result").innerHTML = "Please enter time.";
        return;
    }

    var pacePerSecond = totalSeconds / distance;
    var paceMinutes = Math.floor(pacePerSecond / 60);
    var paceSeconds = Math.floor(pacePerSecond % 60);

    if (paceSeconds < 10) paceSeconds = "0" + paceSeconds;

    document.getElementById("pace_result").innerHTML = paceMinutes + ":" + paceSeconds + " per kilometer";
    
    var secondsCounter = pacePerSecond;
    while (secondsCounter < totalSeconds) {
        var paceMin = Math.floor(secondsCounter / 60);
        document.getElementById("pace_timings").innerHTML += "<br>" + secondsCounter;
       secondsCounter += pacePerSecond;
    }

   // for (let i = 1; i <= distance; i++) {
   //     document.getElementById("pace_timings").innerHTML = paceMinutes + ":" + paceSeconds;
   // }
}
    
// 2. Vanta Initialization (Wait for window to load)
window.addEventListener('DOMContentLoaded', () => {
    VANTA.GLOBE({
        el: "#vanta-canvas",
        mouseControls: true,
        touchControls: true,
        gyroControls: false,
        minHeight: 200.00,
        minWidth: 200.00,
        scale: 1.00,
        scaleMobile: 1.00,
        color: 0x3f51b5,
        backgroundColor: 0x23153c
    })
});