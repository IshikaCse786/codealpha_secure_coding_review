// SecureCode - Code Review Dashboard

const codeExamples = {

    password: {
        code: `username = input("Enter username")
password = "admin123"

print("Login successful")`,

        title: "Hardcoded Password",
        risk: "HIGH",
        issue: "A password is directly stored inside the source code.",
        solution: "Store secrets outside source code using environment variables. Use secure password hashing for stored user passwords."
    },

    sql: {
        code: `username = input("Enter username")

query = "SELECT * FROM users WHERE name = '" + username + "'"`,

        title: "Unsafe SQL Query",
        risk: "HIGH",
        issue: "User input is directly combined with an SQL query.",
        solution: "Use parameterized SQL queries instead of string concatenation."
    },

    input: {
        code: `age = input("Enter your age")

print("Your age is:", age)`,

        title: "Unvalidated User Input",
        risk: "MEDIUM",
        issue: "The input is accepted without checking its expected format or range.",
        solution: "Validate input type, format and allowed range before processing it."
    },

    safe: {
        code: `import os

password = os.environ.get("APP_PASSWORD")

if password:
    print("Configuration loaded")
else:
    print("Configuration missing")`,

        title: "Externalized Configuration",
        risk: "LOW",
        issue: "This example retrieves a secret from an environment variable instead of hardcoding it. This alone does not guarantee secure authentication.",
        solution: "Keep secrets out of source code, restrict environment access, and use secure password hashing and authentication controls."
    }

};

// Get HTML elements
const codeSelect = document.getElementById("codeSelect");
const codeDisplay = document.getElementById("codeDisplay");
const analyzeBtn = document.getElementById("analyzeBtn");
const analysisResult = document.getElementById("analysisResult");

// Display selected code
function displayCode() {

    const selected = codeSelect.value;

    codeDisplay.textContent = codeExamples[selected].code;

    analysisResult.textContent =
        "Click Analyze Code to review this example.";

}

// Analyze selected example
function analyzeCode() {

    const selected = codeSelect.value;

    const result = codeExamples[selected];

    let riskColor = "#5de5a0";

    if (result.risk === "HIGH") {
        riskColor = "#ff7777";
    }

    if (result.risk === "MEDIUM") {
        riskColor = "#ffd36b";
    }

    analysisResult.innerHTML = "";

    const title = document.createElement("h3");
    title.textContent = "Analysis Result: " + result.title;

    const risk = document.createElement("p");
    risk.textContent = "Risk Level: " + result.risk;
    risk.style.color = riskColor;

    const issue = document.createElement("p");
    issue.textContent = "Finding: " + result.issue;

    const solution = document.createElement("p");
    solution.textContent = "Recommendation: " + result.solution;

    analysisResult.append(title, risk, issue, solution);

}

// Event listeners
codeSelect.addEventListener("change", displayCode);

analyzeBtn.addEventListener("click", analyzeCode);

// Initial display
displayCode();

console.log("SecureCode Dashboard Loaded Successfully!");