//using Timers and Promises for sequential tasks
function runSequential(tasks, delay){
    const results = [];

    async function executeTasks(){
        if(index >= tasks.length){
            console.log("All tasks completed");
            return results;
        }
        const result = await tasks[index]();
        results.push(result);

        await new Promise(resolve => setTimeout(resolve, delay));
        index++;
        return executeTasks();
    }
    let index = 0;
    return executeTasks();
}
// Example tasks
const tasks = [
    () => Promise.resolve("Task 1 completed"),
    () => Promise.resolve("Task 2 completed"),
    () => Promise.resolve("Task 3 completed")
];
runSequential(tasks, 500).then(results => {
    console.log("Results:", results);
});