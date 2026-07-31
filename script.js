const form = document.getElementById("contactForm");
const successCard = document.getElementById("successCard");
const resetBtn = document.getElementById("resetBtn");

const nameInput = document.getElementById("name");
const emailInput = document.getElementById("email");
const messageInput = document.getElementById("message");

const nameError = document.getElementById("nameError");
const emailError = document.getElementById("emailError");
const messageError = document.getElementById("messageError");

// Helper to show errors with animation classes
function showError(input, errorElement, message) {
    const formGroup = input.closest(".form-group");
    formGroup.classList.add("has-error");
    errorElement.textContent = message;
    errorElement.classList.add("visible");
}

// Helper to clear errors
function clearError(input, errorElement) {
    const formGroup = input.closest(".form-group");
    formGroup.classList.remove("has-error");
    errorElement.classList.remove("visible");
    setTimeout(() => {
        if (!formGroup.classList.contains("has-error")) {
            errorElement.textContent = "";
        }
    }, 300);
}

// Real-time validation clearance during typing
nameInput.addEventListener("input", () => {
    if (nameInput.value.trim() !== "") {
        clearError(nameInput, nameError);
    }
});

emailInput.addEventListener("input", () => {
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (emailInput.value.trim() !== "" && emailRegex.test(emailInput.value.trim())) {
        clearError(emailInput, emailError);
    }
});

messageInput.addEventListener("input", () => {
    if (messageInput.value.trim() !== "") {
        clearError(messageInput, messageError);
    }
});

form.addEventListener("submit", function (event) {
    event.preventDefault();

    let isValid = true;

    const name = nameInput.value.trim();
    const email = emailInput.value.trim();
    const message = messageInput.value.trim();

    // Name Validation
    if (name === "") {
        showError(nameInput, nameError, "Name is required.");
        isValid = false;
    } else {
        clearError(nameInput, nameError);
    }

    // Email Validation
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (email === "") {
        showError(emailInput, emailError, "Email is required.");
        isValid = false;
    } else if (!emailRegex.test(email)) {
        showError(emailInput, emailError, "Enter a valid email address.");
        isValid = false;
    } else {
        clearError(emailInput, emailError);
    }

    // Message Validation
    if (message === "") {
        showError(messageInput, messageError, "Message is required.");
        isValid = false;
    } else {
        clearError(messageInput, messageError);
    }

    if (isValid) {
        // Hide form and display success card
        form.style.display = "none";
        successCard.style.display = "flex";
        form.reset();
    }
});

// Reset form screen
resetBtn.addEventListener("click", function() {
    successCard.style.display = "none";
    form.style.display = "block";
});