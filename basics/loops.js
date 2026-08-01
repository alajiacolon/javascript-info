console.log("Output even numbers in a loop:")

for (let i = 0; i <= 10 ; i++) {
    if ((i%2) != 0){
        continue; 
    }
    console.log(i);
}

console.log("Rewrite the code changing the for loop to while .");
// for (let i = 0; i < 3; i++) {
//     alert( `number ${i}!` );
// }
// let i = 0;
// while (i < 3) {
//     console.log( `number ${i}!` );
//     i++;
// }
// console.log("/n");
// console.log("Repeat until the input is correct:");
// let number;
// do {
//     number = prompt("Name a number over 100:");
// } while (number <= 100 && number);

console.log("Finding prime numbers");
let n = 10;

nextprime:
for (let i = 2; i <= n; i++) {
    for (let j = 2 ; j < i ; j++){
        if (i % j == 0) {
            continue nextprime;
        }
    }
    console.log(i)
}

console.log("This section is using a switch statemnt");
let a = +prompt("a?"); // the + turns the response into a number
switch (a) {
    case 0:
        alert(0);
        break;
    case 1: 
        alert(1);
        break;
    case 2:
    case 3:
        alert("2,3");
        break;
}
