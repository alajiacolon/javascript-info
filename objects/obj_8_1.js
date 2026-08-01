/*
Write the code, one line for each action:

Create an empty object user.
Add the property name with the value John.
Add the property surname with the value Smith.
Change the value of the name to Pete.
Remove the property name from the object.

*/

let user = {};
user.name = "John";
user.surname = "Smith";
user.name = "Pete";
delete user.name; 

//Check for emptiness
// Write the function isEmpty(obj) which returns true if the object has no properties, false otherwise.
function isEmpty(obj) {
    let count = 0;
    for (item in obj){
        count++;
    }
    if (count == 0) return true;
    if (count > 0) return false;
}
let schedule = {};

console.log( isEmpty(schedule) ); // true

schedule["8:30"] = "get up";

console.log( isEmpty(schedule) ); // false

//Write the code to sum all salaries and store in the variable sum. Should be 390 in the example above.
let salaries = {
    John: 100,
    Ann: 160,
    Pete: 130
}
let sum = 0;
for (salary in salaries){
    sum += salaries[salary];
}
console.log(sum); //390

//Create a function multiplyNumeric(obj) that multiplies all numeric property values of obj by 2.
// before the call
let menu = {
    width: 200,
    height: 300,
    title: "My menu"
};
function multiplyNumeric(obj) {
    for (key in obj) {
        if (typeof(obj[key]) == "number"){
            obj[key] *= 2;
        }
    }
}
multiplyNumeric(menu);
console.log(menu);

/*
Create an object calculator with three methods:

read() prompts for two values and saves them as object properties with names a and b respectively.
sum() returns the sum of saved values.
mul() multiplies saved values and returns the result.
*/

let calculator = {
    read(a, b){
        this.a = a;
        this.b = b;
    },
    sum() {
        return this.a + this.b
    },
    mul() {
        return this.a * this.b
    }
};

calculator.read(2, 10);
console.log( calculator.sum() );
console.log( calculator.mul() );

// Modify the code of up, down, and showStep to make the calls chainable
let ladder = {
    step: 0,
    up() {
        this.step++;
        return this;
    },
    down() {
        this.step--;
        return this;
    },
    showStep: function() { // shows the current step
        alert( this.step );
        return this;
    }
};

// ladder.up().up().down().showStep().down().showStep();