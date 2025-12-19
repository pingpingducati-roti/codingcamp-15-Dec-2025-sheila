// Function to handle the Welcome Prompt
function initGreeting() {
    const name = prompt("What is your name?", "Stranger");
    const display = document.getElementById("display-name");
    
    if (name) {
        display.innerText = name;
    } else {
        display.innerText = "Guest";
    }
}

// Form Validation and Submission
const contactForm = document.getElementById("contactForm");

contactForm.addEventListener("submit", function(e) {
    e.preventDefault(); // Stop page reload

    // 1. Collect Values
    const name = document.getElementById("input-name").value;
    const birth = document.getElementById("input-birth").value;
    const gender = document.querySelector('input[name="gender"]:checked').value;
    const message = document.getElementById("input-message").value;
    const now = new Date();

    // 2. Simple Validation (Already helped by 'required' attribute in HTML)
    if (name.length < 3) {
        alert("Name must be at least 3 characters");
        return;
    }

    // 3. Update the Output Box
    document.getElementById("res-time").innerText = now.toLocaleString();
    document.getElementById("res-name").innerText = name;
    document.getElementById("res-birth").innerText = birth;
    document.getElementById("res-gender").innerText = gender;
    document.getElementById("res-message").innerText = message;

    // Optional: Visual feedback
    const outputBox = document.getElementById("outputBox");
    outputBox.style.border = "2px solid #000000ff";
    setTimeout(() => outputBox.style.border = "none", 2000);
});

// Initialize prompt when page loads
window.onload = initGreeting;