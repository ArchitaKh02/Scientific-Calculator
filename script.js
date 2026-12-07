
const display = document.getElementById("result");
const expressionDisplay = document.getElementById("expression");
const historyList = document.getElementById("historyList");

let expression = "";
let angleMode = "DEG";
let history = [];

// Scientific functions
function calculate() {
    try {
        if (!expression) return;

        // Prevent unwanted characters
        if (!/^[0-9+\-*/().%!^a-zA-Z\s]+$/.test(expression)) {
            throw new Error("Invalid expression");
        }

        // Convert scientific functions to degree/radian mode
        const scope = {
            pi: Math.PI,
            e: Math.E,

            sin: x => Math.sin(toRadians(x)),
            cos: x => Math.cos(toRadians(x)),
            tan: x => {
               const radians = toRadians(x);

               if (Math.abs(Math.cos(radians)) < 1e-12) {
                   throw new Error("Undefined");
               }

               return Math.tan(radians);
            },   

            sqrt: Math.sqrt,
            log: Math.log10,
            ln: Math.log,
            abs: Math.abs,
            factorial: math.factorial
        };

        const answer = math.evaluate(expression, scope);

        if (typeof answer !== "number" || !Number.isFinite(answer)) {
            throw new Error("Invalid result");
        }

        const formatted = Number(answer.toPrecision(12)).toString();

        expressionDisplay.textContent = expression + " =";
        display.value = formatted;

        addHistory(expression, formatted);

        expression = formatted;

    } catch (error) {
        display.value = "Error";
        expressionDisplay.textContent = "Invalid calculation";
        expression = "";
    }
}

// Convert degrees into radians
function toRadians(value) {
    return angleMode === "DEG"
        ? value * Math.PI / 180
        : value;
}

// Handle calculator buttons
document.querySelector(".keypad").addEventListener("click", function(event) {
    const button = event.target.closest("button");

    if (!button) return;

    const value = button.dataset.value;
    const action = button.dataset.action;

    if (action === "clear") {
        expression = "";
        display.value = "0";
        expressionDisplay.textContent = "Ready for calculation";
    }

    else if (action === "delete") {
        expression = expression.slice(0, -1);
        display.value = expression || "0";
    }

    else if (action === "calculate") {
        calculate();
    }

    else if (value !== undefined) {
        if (display.value === "Error") {
            expression = "";
        }

        if (expression === "0" && /^[0-9]$/.test(value)) {
            expression = value;
        } else {
            expression += value;
        }

        display.value = expression;
        expressionDisplay.textContent = "Calculation in progress...";
    }
});

// Switch DEG and RAD
document.querySelectorAll(".mode").forEach(button => {
    button.addEventListener("click", function() {
        angleMode = this.dataset.mode;

        document.querySelectorAll(".mode").forEach(btn => {
            btn.classList.remove("active");
        });

        this.classList.add("active");
    });
});

// Calculation history
function addHistory(question, answer) {
    history.unshift({ question, answer });

    historyList.innerHTML = "";

    history.forEach(item => {
        const row = document.createElement("div");
        row.className = "history-item";

        const questionText = document.createElement("span");
        questionText.textContent = item.question;

        const answerText = document.createElement("strong");
        answerText.textContent = item.answer;

        row.append(questionText, answerText);
        historyList.appendChild(row);
    });
}

// Clear history
document.getElementById("clearHistory").addEventListener("click", function() {
    history = [];
    historyList.innerHTML =
        '<p class="empty">Your calculations will appear here.</p>';
});

// Keyboard support
document.addEventListener("keydown", function(event) {
    const key = event.key;

    if (/^[0-9.]$/.test(key)) {
        appendValue(key);
    }

    else if (["+", "-", "*", "/", "(", ")", "%", "^", "!"].includes(key)) {
        appendValue(key);
    }

    else if (key === "Enter" || key === "=") {
        event.preventDefault();
        calculate();
    }

    else if (key === "Backspace") {
        expression = expression.slice(0, -1);
        display.value = expression || "0";
    }

    else if (key === "Escape") {
        expression = "";
        display.value = "0";
        expressionDisplay.textContent = "Ready for calculation";
    }
});

function appendValue(value) {
    if (display.value === "Error") {
        expression = "";
    }

    expression += value;
    display.value = expression;
}
