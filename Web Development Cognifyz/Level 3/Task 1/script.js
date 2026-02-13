function showMessage() {
    alert("Welcome to Cognifyz Premium Internship Project 🚀");
}

function toggleMenu() {
    document.getElementById("navLinks").classList.toggle("show");
}

function toggleMode() {
    document.body.classList.toggle("light-mode");
}

function validateForm() {
    let name = document.getElementById("name").value;
    let email = document.getElementById("email").value;
    let message = document.getElementById("formMessage");

    if (name === "" || email === "") {
        message.style.color = "red";
        message.innerText = "Please fill all fields!";
        return false;
    }

    message.style.color = "lightgreen";
    message.innerText = "Form submitted successfully!";
    return false;
}

/* Reveal Animation */
function revealOnScroll() {
    const reveals = document.querySelectorAll(".reveal");

    reveals.forEach((element) => {
        const windowHeight = window.innerHeight;
        const elementTop = element.getBoundingClientRect().top;
        const revealPoint = 100;

        if (elementTop < windowHeight - revealPoint) {
            element.classList.add("active");
        }
    });
}

window.addEventListener("scroll", revealOnScroll);



