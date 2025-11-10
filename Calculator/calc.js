let expression = "";
let result = "0";
let num = document.getElementById("numeral");
let expr = document.getElementById("expr");
let arr = ["+", "-", "*", "/"];

function resetBox() {
    num.innerHTML = result;
    expr.innerHTML = expression;
}

resetBox();

function numeralClick(num) {
    if (num === "." && result.includes(".")) return;
    if (!(eval(result) == 0 && (num == "0" || num == "00"))) {
        (result == "0" && num != ".") ? result = num : result += num;
        resetBox();
    }
}

function opClick(op) {
    if (arr.includes(expression.slice(-1))) {
        expression = expression.slice(0, -1) + op;
    }
    else {
        expression += result + op;
    }
    result = "0";
    resetBox();
}

function calc() {
    expression = eval(expression+result).toString();
    result = expression;
    expression = "";
    resetBox();
}

function cls() {
    expression = "";
    result = "0";
    resetBox();
}

function backspace() {
    if (result.length > 1) {
        result = result.slice(0, -1);
    }
    else {
        result = "0";
    }
    resetBox();
}