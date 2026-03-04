let n1 = 0;
let n2 = 0;
let op;

function operate(op) {
    switch (op) {
        case '+':
            add();
            break;
        case '-':
            subtract();
            break;
        case '*':
            multiply();
            break;
        case '/':
            divide();
            break;
        default:
            console.log("Not a valid operation!");
            break;
    }
}

function add(n1, n2) {
    return n1 + n2;
}
console.log(add(5, 4));

function subtract(n1, n2) {
    return n1 - n2;
}
console.log(subtract(5, 4));

function multiply(n1, n2) {
    return n1 * n2;
}
console.log(multiply(5, 4));

function divide(n1, n2) {
    return n1 / n2;
}
console.log(divide(5, 4));
