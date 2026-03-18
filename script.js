const form = document.getElementById("registrationForm");

// Inputs
const firstName = document.getElementById("firstName");
const middleName = document.getElementById("middleName");
const lastName = document.getElementById("lastName");
const course = document.getElementById("course");
const password = document.getElementById("password");
const togglePassword = document.getElementById("togglePassword");
const strengthFill = document.getElementById("strengthFill");
const gender = document.getElementsByName("gender");
const terms = document.getElementById("terms");

// Regex
const nameRegex = /^[A-Za-z ]+$/;
const strongPassword = /^(?=.*[A-Z])(?=.*\d)(?=.*[@$!%*?&]).{8,}$/;

togglePassword.addEventListener("click", () => {
    password.type = password.type === "password" ? "text" : "password";
});

[firstName, middleName, lastName].forEach(input => {
    input.addEventListener("input", function () {
        this.value = this.value.replace(/\b\w/g, c => c.toUpperCase());
    });
});


password.addEventListener("input", () => {
    const val = password.value;

    if (val.length < 6) {
        strengthFill.style.width = "30%";
        strengthFill.style.background = "red";
    } else if (val.match(/^(?=.*[A-Za-z])(?=.*\d).{6,}$/)) {
        strengthFill.style.width = "60%";
        strengthFill.style.background = "orange";
    } else if (val.match(strongPassword)) {
        strengthFill.style.width = "100%";
        strengthFill.style.background = "green";
    } else {
        strengthFill.style.width = "0%";
    }
});


form.addEventListener("submit", function (e) {
    e.preventDefault();

    let isValid = true;

    document.querySelectorAll(".error").forEach(e => e.textContent = "");

    if (!nameRegex.test(firstName.value)) {
        showError(firstName, "Letters only");
        isValid = false;
    }

    if (middleName.value && !nameRegex.test(middleName.value)) {
        showError(middleName, "Letters only");
        isValid = false;
    }

    if (!nameRegex.test(lastName.value)) {
        showError(lastName, "Letters only");
        isValid = false;
    }

    if (course.value === "") {
        showError(course, "Select course");
        isValid = false;
    }

    if (!strongPassword.test(password.value)) {
        showError(password, "Weak password");
        isValid = false;
    }

    let selected = false;
    gender.forEach(g => {
        if (g.checked) selected = true;
    });

    if (!selected) {
        showError(gender[0], "Select gender");
        isValid = false;
    }

    if (!terms.checked) {
        showError(terms, "Accept terms");
        isValid = false;
    }

    if (isValid) {
        alert("Registration Successful!");
        form.reset();
        strengthFill.style.width = "0%";
    }
});


function showError(input, message) {
    const group = input.closest(".form-group");
    group.querySelector(".error").textContent = message;
}