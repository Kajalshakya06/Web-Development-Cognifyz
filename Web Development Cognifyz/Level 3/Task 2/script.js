// Reveal Animation
function revealOnScroll(){
    const reveals = document.querySelectorAll(".reveal");

    reveals.forEach((element)=>{
        const windowHeight = window.innerHeight;
        const elementTop = element.getBoundingClientRect().top;
        const revealPoint = 100;

        if(elementTop < windowHeight - revealPoint){
            element.classList.add("active");
        }
    });
}

window.addEventListener("scroll", revealOnScroll);


// Open Modal
function openForm(){
    document.getElementById("applyForm").style.display = "flex";
}

// Close Modal
function closeForm(){
    document.getElementById("applyForm").style.display = "none";
}

// Submit Form
function submitForm(){
    document.getElementById("formMsg").innerText = "Application Submitted Successfully!";
    document.getElementById("formMsg").style.color = "lightgreen";
    return false; // prevent page reload
}

