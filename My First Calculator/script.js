const screen = document.getElementById("screen")
const buttons = document.querySelectorAll("button")

let firstNumber = "";
let secondNumber = "";
let operator = "";
let shouldResetScreen = false;

buttons.forEach(button => {
    button.addEventListener("click", () => {
        handleInput(button.textContent);
    });
});

function handleInput(value) {
    if (value === "C") {
        clearCalculator();
    } else if (value === "=") {
        calculate();
    } else if (isOperator(value)) {
        setOperator(value);
    } else {
        appendNumber(value);
    }
}

function clearCalculator() {
    firstNumber = "";
    secondNumber = "";
    operator = "";
    screen.textContent = "0";
}

function appendNumber(number) {
    if (operator === "") {
        firstNumber += number;
        screen.textContent = firstNumber;
    } else {
        secondNumber += number;
        screen.textContent = secondNumber;
    }
}

function setOperator(op) {
    if (firstNumber === "") return;
    operator = op;
}

function isOperator(value) {
    return value === "+" || value === "-" || value === "*" || value === "/";
}

function calculate() {
    if (firstNumber === "" || secondNumber === "" || operator === "") return;

    let result;

    const num1 = Number(firstNumber);
    const num2 = Number(secondNumber);

    if (operator === "+") result = num1 + num2;
    if (operator === "-") result = num1 - num2;
    if (operator === "*") result = num1 * num2;
    if (operator === "/") result = num1 / num2;

    screen.textContent = result;
    firstNumber = result.toString();
    secondNumber = "";
    operator = "";
}