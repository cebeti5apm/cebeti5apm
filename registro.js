<!--sirve para registrar nuevos usuarios. Primero obtiene los datos que la persona escribió en el formulario, como nombre, apellidos, número de control, semestre, turno y especialidad.-->

const formularioRegistro = document.getElementById("registroForm");

const registrationForm = document.getElementById("registrationForm");

registrationForm.addEventListener("submit", function(event) {
    event.preventDefault();

    const name = document.getElementById("Name").value.trim();
    const lastName = document.getElementById("LastName").value.trim();
    const secondLastName = document.getElementById("SecondLastName").value.trim();
    const studentID = document.getElementById("StudentID").value.trim();
    const semester = document.getElementById("Semester").value.trim();
    const shift = document.getElementById("Shift").value.trim();
    const specialty = document.getElementById("specialty").value;
    const password = document.getElementById("password").value;
    const confirmPassword = document.getElementById("confirmPassword").value;

    // Password validation
    if (password !== confirmPassword) {
        alert("Passwords do not match.");
        return;
    }

    if (password.length > 8) {
        alert("The password cannot be longer than 8 characters.");
        return;
    }

    const users = JSON.parse(localStorage.getItem("users") || "[]");

    // Check if the student ID is already registered
    const exists = users.some(user => user.studentID === studentID);

    if (exists) {
        alert("This student ID is already registered.");
        return;
    }

    // Save the new user, including the password
    const newUser = {
        name,
        lastName,
        secondLastName,
        studentID,
        semester,
        shift,
        specialty,
        password
    };

    users.push(newUser);
    localStorage.setItem("users", JSON.stringify(users));

    alert("Registration successful!");
    window.location.href = "login.html";
});
