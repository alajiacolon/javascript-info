let styles = ["Jazz", "Blues"];
console.log(styles);

//Append "Rock-n-Roll"
styles.push("Rock-n-Roll");
console.log(styles);

let middle = Math.floor((styles.length - 1) / 2)
styles[middle] = "Classics";
console.log(styles);

styles.shift();
console.log(styles);

styles.unshift("Rap", "Reggae");
console.log(styles)

function sumInput() {

    let numbers = [];

    while (true) {

        let value = prompt("A number please?", 0);

        // should we cancel?
        if (value === "" || value === null || !isFinite(value)) break;

        numbers.push(+value);
    }

    let sum = 0;
    for (let number of numbers) {
        sum += number;
    }
    return sum;
}

alert(sumInput());

console.log(sumInput());