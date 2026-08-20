let lunches = [];

function addLunchToEnd(lunches, item){
    lunches.push(item);

    console.log(`${item} added to the end of the lunch menu.`);
    return lunches
}

function addLunchToStart(lunches, item){
    lunches.unshift(item);

    console.log(`${item} added to the start of the lunch menu.`);
    return lunches
}

function removeFirstLunch(lunches){
    if(lunches.length === 0){
        console.log("No lunches to remove.");
    }else {
        let item = lunches.shift();
        console.log(`${item} removed from the start of the lunch menu.`)
    }
    return lunches;
}

function removeLastLunch(lunches){
    if(lunches.length === 0){
        console.log("No lunches to remove.");
    }else {
        let item = lunches.pop();
        console.log(`${item} removed from the end of the lunch menu.`)
    }
    return lunches;
}

function getRandomLunch( lunches ){
    let num = Math.floor(Math.random() * lunches.length);
    let random = lunches[num];

    if(lunches.length === 0){
        console.log(`No lunches available.`);
    }else {
        console.log(`Randomly selected lunch: ${random}`);
    }
}

function showLunchMenu( lunches ){
    if (lunches.length == 0){
        console.log("The menu is empty.");
    }else{
        console.log(`Menu items: ${lunches.join(", ")}`)
    }
}


//Tests:
showLunchMenu(["Greens", "Corns", "Beans"]);