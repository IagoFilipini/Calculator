let n1 = "";
let n2 = "";
let op = "";
const display = document.querySelector("#display");
const buttons = document.querySelectorAll("button");

buttons.forEach(button => {
    button.addEventListener("click", (event) => {
        const value = event.target.textContent;

        if (!isNaN(value)) {
            if (!op) {
                n1 += value;
                display.value = n1;
            } else {
                n2 += value;
                display.value = n2;
            }
        } else if (value === "CE") {
            n1 = "";
            n2 = "";
            op = "";
            display.value = "";
        } else if (value === "=") {
            const result = operate(op, Number(n1), Number(n2));
            display.value = result;
            n1 = result.toString();
            n2 = "";
            op = "";
        } else {
            op = value;
        }
    });
});

function operate(operator, a, b) {
    switch (operator) {
        case '+': return a + b;
        case '-': return a - b;
        case '*': return a * b;
        case '/': return b === 0 ? "Erro" : a / b;
    }
}