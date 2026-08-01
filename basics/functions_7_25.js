function min(a , b) {
    if(a < b){
        return console.log(`${a} is the smaller number!`);
    }else if (b < a){
        return console.log(`${b} is the larger number!`)
    }else {
        return console.log("These numbers are euqal silly.")
    }
}

min(2, 5);
min(3, -1);
min(1,1);

let ask = (question, yes, no) => {
    if (confirm(question)) yes();
    else no();
}
ask(
    "Do you agree?",
    function() { alert("You agreed."); },
    function() { alert("You canceled the execution."); }
);