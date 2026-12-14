
const allowedRollNumbers = [
    "2630261",
    "2630403",
    "2630405",
    "2630407",
    "2630409",
    "2630411",
    "2630413",
    "2630415",
    "2630417",
    "2630419",
    "2630421",
    "2630423",
    "2630425",
    "2630367",
    "2630369",
    "2630371",
    "2630373",
    "2630375",
    "2630377",
    "2630379",
    "2630381",
    "2630383",
    "2630385",
    "2630387",
    "2630389",
    "2630391",
    "2630393",
    "2630395",
    "2630397",
    "2630399",
    "2630401",
    "2630521",
    "2630531",
    "2630455",
    "2630456",
    "2630457",
    "2630458",
    "2630459",
    "2630460",
    "2630461",
    "2630462",
    "2630463",
    "2630464",
    "2630465",
    "2630488",
    "2630535"
];

const commonPassword = "CQ2026";

document.getElementById("loginForm").addEventListener("submit", function(event) {
    event.preventDefault();

    const rollNumber = document.getElementById("rollNumber").value.trim();
    const password = document.getElementById("password").value;
    const message = document.getElementById("loginMessage");

    if (allowedRollNumbers.includes(rollNumber) && password === commonPassword) {
        sessionStorage.setItem("codequestLoggedIn", "true");
        sessionStorage.setItem("studentRollNumber", rollNumber);

        message.textContent = "Login successful! Redirecting...";
        message.style.color = "#A6AE86";

        setTimeout(function() {
            window.location.href = "topics.html";
        }, 700);

    } else {
        message.textContent = "Invalid roll number or password.";
        message.style.color = "#E58B8B";
    }
});
