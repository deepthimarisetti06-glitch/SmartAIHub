function login() {
    const username = document.getElementById("username").value;
    const password = document.getElementById("password").value;

    if (username === "Deepthi" && password === "1234567890") {
        alert("Login Successful!");
        window.location.href = "/dashboard";
    } else {
        alert("Invalid Username or Password");
    }
}

function goToLogin() {
    window.location.href = "/login";
}

function updateOutput(message) {
    document.getElementById("output").innerHTML = message;
}

async function startAssistant() {
    const prompt = document.getElementById("employeeTask").value;

    const response = await fetch("/generate", {
        method: "POST",
        headers: {
            "Content-Type": "application/json"
        },
        body: JSON.stringify({
            prompt: "Help an employee complete this task: " + prompt
        })
    });

    const data = await response.json();
    updateOutput(data.response);
}

async function customerSupport() {
    const prompt = document.getElementById("customerQuery").value;

    const response = await fetch("/generate", {
        method: "POST",
        headers: {
            "Content-Type": "application/json"
        },
        body: JSON.stringify({
            prompt: "Answer this customer query professionally: " + prompt
        })
    });

    const data = await response.json();
    updateOutput(data.response);
}

async function knowledgeAssistant() {

    const prompt = document.getElementById("knowledgeQuery").value;

    const response = await fetch("/generate", {
        method: "POST",
        headers: {
            "Content-Type": "application/json"
        },
        body: JSON.stringify({
            prompt: prompt
        })
    });

    const data = await response.json();

    updateOutput(data.response);
}

async function generateDocument() {
    const prompt = document.getElementById("documentPrompt").value;

    const response = await fetch("/generate", {
        method: "POST",
        headers: {
            "Content-Type": "application/json"
        },
        body: JSON.stringify({
            prompt: "Generate a professional business document: " + prompt
        })
    });

    const data = await response.json();
    updateOutput(data.response);
}

async function startWorkflow() {
    const prompt = document.querySelector("textarea").value;

    const response = await fetch("/generate", {
        method: "POST",
        headers: {
            "Content-Type": "application/json"
        },
        body: JSON.stringify({
            prompt: "Suggest an automated workflow for: " + prompt
        })
    });

    const data = await response.json();
    updateOutput(data.response);
}

async function personalize() {
    const prompt = document.querySelector("textarea").value;

    const response = await fetch("/generate", {
        method: "POST",
        headers: {
            "Content-Type": "application/json"
        },
        body: JSON.stringify({
            prompt: "Generate personalized recommendations for: " + prompt
        })
    });

    const data = await response.json();
    updateOutput(data.response);
}