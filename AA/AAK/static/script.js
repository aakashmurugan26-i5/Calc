const display = document.getElementById("d");
const history = document.getElementById("h");

let num1 = "";
let operator = "";

function appendNumber(num) {
    display.innerText += num;
}

function chooseOperator(op) {
    num1 = display.innerText;
    operator = op;
    display.innerText = "";
}

function calculate() {
    let num2 = display.innerText;
    let result;

    if (operator === "+") {
        result = Number(num1) + Number(num2);
    }
    else if (operator === "-") {
        result = Number(num1) - Number(num2);
    }
    else if (operator === "*") {
        result = Number(num1) * Number(num2);
    }
    else if (operator === "/") {
        result = Number(num1) / Number(num2);
    }

    history.innerText = num1 + " " + operator + " " + num2 + " =";
    display.innerText = result;

    num1 = "";
    operator = "";
}

function clearAll() {
    display.innerText = "";
    history.innerText = "";
    num1 = "";
    operator = "";
}

function deleteLast() {
    display.innerText = display.innerText.slice(0, -1);
}
