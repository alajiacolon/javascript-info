//Create a function unique(arr) that should return an array with unique items of arr
function unique(arr) {
    let val_set = new Set(arr);

    let val_arr = []; 

    for (let val of val_set){
        val_arr.push(val);
    }
    return val_arr
}

let values = ["Hare", "Krishna", "Hare", "Krishna",
    "Krishna", "Krishna", "Hare", "Hare", ":-O"
];

console.log(unique(values)); // Hare, Krishna, :-O

//Filter anagrams using maps and sets
console.log("Filtering anagrams...")
function aclean(arr){
    let sorted = new Map();

    for (let value of arr){
        // let lower = value.toLowerCase();
        // let chars = [...lower];

        // chars.sort();
        // chars = chars.join("");
        let chars = value.toLowerCase().split("").sort().join(""); 
        
        sorted.set(chars, value);
    }
    console.log(sorted)
    return Array.from(sorted.values()); 
}

let arr = ["nap", "teachers", "cheaters", "PAN", "ear", "era", "hectares"];

console.log( aclean(arr) ); // "nap,teachers,ear" or "PAN,cheaters,era"