function Calculator(){
    this.read = function(a, b){
        this.a = a;
        this.b = b;
    },
    this.sum = function() {
        return this.a + this.b
    },
    this.mul = function() {
        return this.a * this.b
    }
}

let calculator = new Calculator();
calculator.read(5, 10);
console.log("Calculating the sum and product...");
console.log( "Sum=" + calculator.sum() );
console.log( "Mul=" + calculator.mul() );

function Accumulator(startingValue){
    this.value = startingValue;
    this.read = function(){
        newNum = +prompt("Enter a new number");
        this.value += newNum;
    }
}
let accumulator = new Accumulator(1); // initial value 1

accumulator.read(); // adds the user-entered value
accumulator.read(); // adds the user-entered value

console.log(accumulator.value); // shows the sum of these values