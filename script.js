let result = document.getElementById("result");

function appendValue(value) {
    result.value += value;
}

function clearDisplay() {
    result.value = "";
}

function deleteLast() {
    result.value = result.value.slice(0, -1);
}

function calculate() {
    try {
        result.value = eval(result.value);
    } catch {
        result.value = "Error";
        setTimeout(() => clearDisplay(), 1000);
    }
}

/* Keyboard Support */
document.addEventListener("keydown", (e) => {
    if ((e.key >= 0 && e.key <= 9) || "+-*/.%".includes(e.key)) {
        appendValue(e.key);
    }
    if (e.key === "Enter") calculate();
    if (e.key === "Backspace") deleteLast();
    if (e.key === "Escape") clearDisplay();
});
