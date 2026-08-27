//Following freeCodeCamp's Build a Traffic Light Sequencer
const config1 = {
    fault: false,
    phases: [
        { color: "green", duration: 5 },
        { color: "yellow", duration: 2 },
        { color: "red", duration: 4 }
    ]
};

const config2 = {
    fault: false,
    phases: [
        { color: "red", duration: 3 },
        { color: "yellow", duration: -2 },
        { color: "green", duration: 6 }
    ]
};

const config3 = {
    fault: true,
    phases: [
        { color: "green", duration: 5 },
        { color: "yellow", duration: 2 },
        { color: "red", duration: 6 }
    ]
};

const config4 = {
    fault: false,
    phases: []
};

//runSequence with two parameters: config and cycles
//config represents a config object and cycles represents the maximum number of times the sequence can run before stopping.
function runSequence(config, cycles) {
    //a for or while loop to iterate through each phase across the given number of cycles
    while ( cycles > 0 ){
        if ( config.phases.length == 0){
                console.log("No phases found");
            return
        }
        for (let phase of config["phases"]){
            if (config.fault === true){
                console.log("Faulted phase!");
                return
            }

            if (phase.duration <= 0){
                console.log("Invalid phase detected");
            }else {
                console.log(`Switching to ${phase.color} for ${phase.duration} s`)
            }
            
        }
        cycles--;
    }
}

//generateTimeline
function generateTimeline(config, cycles){
    let timeline = [];
    let time = 0;
    while ( cycles > 0 ){
        for (let phase of config["phases"]){
            time += phase.duration;
            timeline.push(time);
        }
        cycles--;
    }
    return timeline
}




//Do not add any extra console.log() statements, as they may cause the tests to fail.
// runSequence(config1, 1)
runSequence(config2, 1) //Switching to red for 3 s, Invalid phase detected, Switching to green for 6 s
// runSequence(config3, 2) // Faulted phase!
// runSequence(config4, 5) //No phases found
// console.log(generateTimeline(config1, 1))