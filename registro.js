sirve para registrar nuevos usuarios. Primero obtiene los datos que la persona escribió en el formulario, como nombre, apellidos, número de control, semestre, turno y especialidad.
const formularioRegistro = document.getElementById("registroForm");

formularioRegistro.addEventListener("submit", function(event) {
    event.preventDefault();

    const nombre = document.getElementById("Nombre").value.trim();
    const app = document.getElementById("APP").value.trim();
    const apm = document.getElementById("APM").value.trim();
    const nmc = document.getElementById("NMC").value.trim();
    const semestre = document.getElementById("Semestre").value.trim();
    const turno = document.getElementById("Turno").value.trim();
    const especialidad = document.getElementById("especialidad").value;
    const password = document.getElementById("password").value;
    const confirmar = document.getElementById("confirmar").value;

    // Validación de contraseña
    if (password !== confirmar) {
        alert("Las contraseñas no coinciden.");
        return;
    }

    if (password.length > 8) {
        alert("La contraseña no puede tener más de 8 caracteres.");
        return;
    }

    const usuarios = JSON.parse(localStorage.getItem("usuarios") || "[]");

    // Verificar si el número de control ya existe
    const existe = usuarios.some(usuario => usuario.nmc === nmc);

    if (existe) {
        alert("El número de control ya está registrado.");
        return;
    }

    // Guardar usuario incluyendo la contraseña
    const nuevoUsuario = {
        nombre,
        app,
        apm,
        nmc,
        semestre,
        turno,
        especialidad,
        password
    };

    usuarios.push(nuevoUsuario);
    localStorage.setItem("usuarios", JSON.stringify(usuarios));
    
    alert("¡Registro exitoso!");
    window.location.href = "login.html";
});
