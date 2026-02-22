//setInterval using setTimeout
function mySetInterval(callback, delay){
    let timerId = null;
    function repeat(){
        callback();
        timerId = setTimeout(repeat, delay);
    }
    timerId = setTimeout(repeat, delay);
    return {
        id : timerId,
        clear(){
            clearTimeout(timerId);
        }
    };
}

function myClearInterval(timer){
    clearTimeout(timer.id);
    console.log("Interval cleared");
}
let count = 0;
const interval = mySetInterval(() => {
    console.log("Hello, Welcome in Programming World");
    count++;
    if(count >= 5){
        myClearInterval(interval);
    }
}, 1000);