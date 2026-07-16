const display = document.getElementById("display");

// Display me value add karna
function appendValue(value) {
    display.value += value;
}

// Display clear karna
function clearDisplay() {
    display.value = "";
}

// Last character delete karna
function deleteLast() {
    display.value = display.value.slice(0, -1);
}

// Calculation
function calculate() {
    try {
        display.value = eval(display.value);
    } catch (error) {
        display.value = "Error";
    }
}

// Keyboard Support
document.addEventListener("keydown", function (event) {

    const key = event.key;

    // Numbers
    if (!isNaN(key)) {
        appendValue(key);
    }

    // Operators
    if (["+", "-", "*", "/", "."].includes(key)) {
        appendValue(key);
    }

    // Enter = Calculate
    if (key === "Enter") {
        event.preventDefault();
        calculate();
    }

    // Backspace = Delete
    if (key === "Backspace") {
        deleteLast();
    }

    // Escape = Clear
    if (key === "Escape") {
        clearDisplay();
    }
});