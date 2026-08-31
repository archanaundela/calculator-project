let currentInput = "0";
let previousInput = "";
let operator = null;

const display = document.getElementById("display");
const history = document.getElementById("history");


function updateDisplay() {
    display.value = currentInput;
}


/* =========================
   NUMBER
========================= */

function appendNumber(number) {

    if (number === "." && currentInput.includes(".")) {
        return;
    }

    if (currentInput === "0" && number !== ".") {
        currentInput = number;
    } else {
        currentInput += number;
    }

    updateDisplay();
}


/* =========================
   OPERATOR
========================= */

function chooseOperator(selectedOperator) {

    if (currentInput === "") return;

    if (previousInput !== "") {
        calculate();
    }

    operator = selectedOperator;
    previousInput = currentInput;

    currentInput = "0";

    history.textContent =
        `${previousInput} ${getOperatorSymbol(operator)}`;

    updateDisplay();
}


/* =========================
   CALCULATE
========================= */

function calculate() {

    if (operator === null || previousInput === "") {
        return;
    }

    let firstNumber = parseFloat(previousInput);
    let secondNumber = parseFloat(currentInput);

    let result;

    switch (operator) {

        case "+":
            result = firstNumber + secondNumber;
            break;

        case "-":
            result = firstNumber - secondNumber;
            break;

        case "*":
            result = firstNumber * secondNumber;
            break;

        case "/":

            if (secondNumber === 0) {
                currentInput = "Error";
                previousInput = "";
                operator = null;

                updateDisplay();
                return;
            }

            result = firstNumber / secondNumber;
            break;
    }

    history.textContent =
        `${previousInput} ${getOperatorSymbol(operator)} ${currentInput} =`;

    currentInput = String(
        Math.round(result * 100000000) / 100000000
    );

    previousInput = "";
    operator = null;

    updateDisplay();
}


/* =========================
   CLEAR
========================= */

function clearDisplay() {

    currentInput = "0";
    previousInput = "";
    operator = null;

    history.textContent = "";

    updateDisplay();
}


/* =========================
   DELETE
========================= */

function deleteLast() {

    if (currentInput.length === 1) {
        currentInput = "0";
    } else {
        currentInput = currentInput.slice(0, -1);
    }

    updateDisplay();
}


/* =========================
   PERCENTAGE
========================= */

function percentage() {

    let number = parseFloat(currentInput);

    if (!isNaN(number)) {
        currentInput = String(number / 100);
    }

    updateDisplay();
}


/* =========================
   OPERATOR SYMBOL
========================= */

function getOperatorSymbol(operator) {

    switch (operator) {

        case "+":
            return "+";

        case "-":
            return "−";

        case "*":
            return "×";

        case "/":
            return "÷";

        default:
            return "";
    }
}


/* =========================
   KEYBOARD SUPPORT
========================= */

document.addEventListener("keydown", function(event) {

    const key = event.key;

    if (!isNaN(key) || key === ".") {
        appendNumber(key);
    }

    else if (
        key === "+" ||
        key === "-" ||
        key === "*" ||
        key === "/"
    ) {
        chooseOperator(key);
    }

    else if (key === "Enter" || key === "=") {
        calculate();
    }

    else if (key === "Backspace") {
        deleteLast();
    }

    else if (key === "Escape") {
        clearDisplay();
    }

    else if (key === "%") {
        percentage();
    }
});
