let currentDate = new Date();

let currentDateFormat = `Current Date and Time: ${currentDate}`;

console.log(currentDateFormat);
console.log("");

function formatDateMMDDYYYY(date) {
    //Your formatDateMMDDYYYY function should convert the current date to month/day/year format and return the string Formatted Date (MM/DD/YYYY): [month]/[day]/[year]
    let options = {
        year: "numeric",
        month: "numeric",
        day: "2-digit",
    }
    let newFormat = date.toLocaleDateString("en-US", options)
    return `Formatted Date (MM/DD/YYYY): ${newFormat}`;
}

function formatDateLong(date) {
    // Your formatDateLong function should convert the current date to Month Day, Year format and return the string Formatted Date (Month Day, Year): [formatted date]
    let options = {
        year: "numeric",
        month: "long",
        day: "2-digit",
    }
    let newFormat = date.toLocaleDateString("en-US", options);

    return `Formatted Date (Month Day, Year): ${newFormat}`;
}

console.log(formatDateMMDDYYYY(currentDate));

console.log(formatDateLong(currentDate));

function getConsonantCount(sentence) {
    const vowels = "aeiou";
    let count = 0;

    for (const char of sentence.toLowerCase()) {
        if (!vowels.includes(char) && char != " ") {
            console.log(char)
            count++;
        }
    }
    return count;
}
console.log(getConsonantCount("Hello, World!"));