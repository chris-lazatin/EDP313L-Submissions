(function() {
    //display
})()

var num1;
var num2;
var key;
var answer;
var hasNumbers = false;

function displayMessage() {
    console.log(document.getElementById("calc-input"));
}

function addNumbers(op) {
    //input
    if (!hasNumbers) {
        var parts = document.getElementById("calc-input").value.trim().split(/\s+/);
        num1 = parts[0];
        num2 = parts[1];
        hasNumbers = true;
    }

    key = op;

    //process
    switch (key) {
        case '+':
            answer = Number(num1) + Number(num2);
            break;

        case '-':
            answer = Number(num1) - Number(num2);
            break;

        case '*':
            answer = Number(num1) * Number(num2);
            break;

        case '/':
            answer = Number(num1) / Number(num2);
            break;

        case '%':
            answer = Number(num1) % Number(num2);
            break;

        default:
            answer = "Error";
            break;
    }

    //output
    document.getElementById("calc-input").value = answer;
}

document.getElementById("btn-add").addEventListener("click", function() {
    addNumbers('+');
});

document.getElementById("btn-subtract").addEventListener("click", function() {
    addNumbers('-');
});

document.getElementById("btn-multiply").addEventListener("click", function() {
    addNumbers('*');
});

document.getElementById("btn-divide").addEventListener("click", function() {
    addNumbers('/');
});

document.getElementById("calc-input").addEventListener("input", function() {
    hasNumbers = false;
});