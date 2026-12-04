Este código sirve para verificar el inicio de sesión de los usuarios. Primero obtiene el número de control y la contraseña que ingresó la persona y los compara con los datos guardados en el navegador.
const formularioLogin = document.getElementById("loginForm");

formularioLogin.addEventListener("submit", function(event) {
    event.preventDefault();

    const nmcIngresado = document.getElementById("NMC").value.trim();
    const passwordIngresada = document.getElementById("password").value;

    const usuarios = JSON.parse(localStorage.getItem("usuarios") || "[]");

    
    const usuarioEncontrado = usuarios.find(
        usuario => usuario.nmc === nmcIngresado && usuario.password === passwordIngresada
    );

    if (usuarioEncontrado) {
        
        const semestre = parseInt(usuarioEncontrado.semestre);
        const libros = librosPorSemestre[semestre];

        if (libros == undefined || libros.length == 0) {
            alert("Hola " + usuarioEncontrado.nombre + ", por el momento no hay libros disponibles para tu semestre.");
            return;
        }

        
        localStorage.setItem("usuarioActual", JSON.stringify(usuarioEncontrado));
        localStorage.removeItem("carrito");

        alert(`¡Bienvenido de nuevo, ${usuarioEncontrado.nombre}!`);
        window.location.href = "inicio.html";
    } else {
        alert("Número de Control o contraseña incorrectos.");
    }
});
