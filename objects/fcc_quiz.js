let questions = [];

let q1 = {
    category: "trivia",
    question: "How many times does the average person blink per day?",
    choices: [
        "60,750",
        "45,050",
        "28,800"
    ],
    answer: "28,800"
}
let q2 = {
    category: "pop culture",
    question: "What year was the first iPhone released?",
    choices: [
        "2010",
        "2005",
        "2007"
    ],
    answer: "2007"
}
let q3 = {
    category: "history",
    question: "What year did World War I begin?",
    choices: [
        "1900",
        "1906",
        "1914"
    ],
    answer: "1914"
}
let q4 = {
    category: "music",
    question: "Which celebritys real name is Robyn Fenty?",
    choices: [
        "Kesha",
        "SZA",
        "Rihanna"
    ],
    answer: "Rihanna"
}
let q5 = {
    category: "animals",
    question: "What animals nickname is sea cow?",
    choices: [
        "Manatee",
        "Seal",
        "Walrus"
    ],
    answer: "Manatee"
}

questions.push(q1, q2, q3, q4, q5);

function getRandomQuestion(options){
    let min = 0;
    let max = options.length;

    let num = Math.floor(Math.random() * (max - min + 1)) + min;    
    return options[num];
}

console.log(getRandomQuestion(questions));

function getRandomComputerChoice(choices){
    let min = 0;
    let max = choices.length;

    let num = Math.floor(Math.random() * (max - min + 1)) + min; 
    console.log(num)       
    return choices[num]; 
}

console.log(getRandomComputerChoice(q1.choices))   
function getResults(question, choice){
    let correct = question.answer;

    if (choice === correct){
        return "The computer's choice is correct!"
    }else {
        return `The computer's choice is wrong. The correct answer is: ${correct}`
    }
}

