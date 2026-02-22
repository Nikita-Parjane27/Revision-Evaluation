//countdown Timer
function createCountdown(seconds, onTick, onComplete){
    let remaining = seconds;
    let timerId = null;
    let startTime = null;

    function tick(){
        onTick(remaining);
        if(remaining <= 0){
            onComplete();
            return;
        }
        remaining--;
        const elapsed = Date.now() - startTime;
        const nextTick = 1000 - (elapsed % 1000);
        timerId = setTimeout(tick, nextTick);
    }
    function start(){
        if(timerId!==null) return; 
        startTime = Date.now();
        tick();
    }
    function pause(){
        if(timerId){
            clearTimeout(timerId);
            timerId = null;
            console.log("Timer paused");
        }
    }
    function resume(){
        if(timerId===null && remaining > 0){
            startTime = Date.now();
            tick();
            console.log("Timer resumed");
        }
    }
    function stop(){
        if(timerId){
            clearTimeout(timerId);
            timerId = null;
            console.log("Timer stopped");
        }
    }
    start();
    return {start, pause, resume, stop};
}
const timer = createCountdown(10, remaining => {
    console.log(`Time remaining: ${remaining} seconds`);
}, () => {
    console.log("Countdown complete!");
});
setTimeout(() => {
    timer.pause();
}, 3000);
setTimeout(() => {
    timer.resume();
}, 6000);
setTimeout(() => {
    timer.stop();
}, 5000);
