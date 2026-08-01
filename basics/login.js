let login = prompt("Enter your username:", "");

if (login == "Admin") {
    let password = prompt("Please enter your password!");
    if (password == "TheMaster") {
        alert("Welcome!");
    }else if (password == "" || password == null) {
        alert("Canceled...");
    }else {
        alert("Wrong password :(")
    }
} else if (login == null || login == "") {
    alert("Canceled!");
}else {
    alert("I don't know you...")
}