//closure + timers
function createTimer(limit, interval){
    let count = 0; 
    let timer = null;

    return function rateLimit(){
        if(count >= limit){
            console.log("Rate limit exceeded. Please wait.");
            return;
        }
        count++;
        console.log(`Hello, Welcome in Programming World. Count: ${count}`);
        if(!timer){
            timer = setTimeout(() => {
                count = 0;
                console.log("Rate limit reset");
                timer=null;
                console.log("Timer cleared");
            }, interval);
        }
    };
}
const rateLimiter = createTimer(5, 10000); 
for(let i = 0; i < 10; i++){
    rateLimiter();
}