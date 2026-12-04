Este código sirve para controlar el funcionamiento de la librería. Primero verifica que el usuario haya iniciado sesión y muestra su nombre, semestre y especialidad.
    Después carga los libros que le corresponden según su semestre y permite buscarlos.
    También controla el carrito de compras, donde se pueden agregar o quitar libros, calcular el total y pasar a la página de pago.

var usuario = JSON.parse(localStorage.getItem("usuarioActual") || "null");
var libros = [];

if (usuario == null) {
    // Si no inició sesión, lo regresa al login
    window.location.href = "login.html";
} else {
    document.getElementById("bienvenida").innerText =
        "Bienvenido " + usuario.nombre + " - Semestre: " + usuario.semestre + " - Especialidad: " + usuario.especialidad;

    // Cargar solo los libros del semestre del alumno
    libros = librosPorSemestre[parseInt(usuario.semestre)] || [];

    if (libros.length == 0) {
        alert("Por el momento no hay libros disponibles para tu semestre.");
        window.location.href = "login.html";
    }
}

function cerrarSesion() {
    // El carrito se borra, pero los libros apartados se conservan
    localStorage.removeItem("usuarioActual");
    localStorage.removeItem("carrito");
}

// El carrito se guarda en el navegador para que no se pierda al recargar
var carrito = JSON.parse(localStorage.getItem("carrito") || "[]");

// Libros apartados (de todos los alumnos, cada uno con su número de control)
var apartados = JSON.parse(localStorage.getItem("apartados") || "[]");

var textoBusqueda = "";

// ---------- MOSTRAR LIBROS ----------
function mostrarLibros() {
    var html = "";

    for (var i = 0; i < libros.length; i++) {
        var l = libros[i];

        // filtro de búsqueda
        if (l.titulo.toLowerCase().indexOf(textoBusqueda.toLowerCase()) == -1) {
            continue;
        }

        html += '<div class="col-12 col-sm-6 col-xl-4">';
        html += '  <div class="card tarjeta">';
        html += '    <div class="portada" style="background:' + l.color + '">';
        html += '      ' + l.titulo;
        html += '      <img src="' + l.imagen + '" onerror="this.style.display=\'none\'">';
        html += '    </div>';
        html += '    <div class="card-body">';
        html += '      <h6 class="card-title">' + l.titulo + '</h6>';
        html += '      <p class="precio mt-2">$' + l.precio + '</p>';
        html += '      <button class="btn btn-outline-success btn-sm w-100" onclick="agregar(' + l.id + ')">Añadir al carrito</button>';
        html += '    </div>';
        html += '  </div>';
        html += '</div>';
    }

    if (html == "") {
        html = '<p class="text-white text-center">No se encontraron libros.</p>';
    }

    document.getElementById("listaLibros").innerHTML = html;
}

function buscar() {
    textoBusqueda = document.getElementById("buscador").value;
    mostrarLibros();
}

function buscarLibro(id) {
    for (var i = 0; i < libros.length; i++) {
        if (libros[i].id == id) {
            return libros[i];
        }
    }
}

// carro
function agregar(id) {
    // Revisar si el libro ya está en el carrito
    for (var i = 0; i < carrito.length; i++) {
        if (carrito[i].id == id) {
            alert("Este libro ya está en tu carrito. No se puede agregar el mismo libro más de una vez.");
            return;
        }
    }

   
    if (estaApartado(id)) {
        alert("Este libro ya lo tienes apartado. Pásalo al carrito desde 'Mis apartados'.");
        return;
    }

    carrito.push({ id: id });
    guardarCarrito();
}

function eliminar(id) {
    for (var i = 0; i < carrito.length; i++) {
        if (carrito[i].id == id) {
            carrito.splice(i, 1);
            break;
        }
    }
    guardarCarrito();
}

//pagina de pago
function irAPagar() {
    if (carrito.length == 0) {
        alert("Tu carrito está vacío.");
        return;
    }
    window.location.href = "pago.html";
}

function guardarCarrito() {
    localStorage.setItem("carrito", JSON.stringify(carrito));
    mostrarCarrito();
}

function mostrarCarrito() {
    var html = "";
    var total = 0;

    for (var i = 0; i < carrito.length; i++) {
        var l = buscarLibro(carrito[i].id);
        if (l == undefined) {
            continue;
        }
        total = total + l.precio;

        html += '<div class="d-flex justify-content-between align-items-center border-bottom py-2">';
        html += '  <div>';
        html += '    <strong>' + l.titulo + '</strong><br>';
        html += '    <small>$' + l.precio + '</small>';
        html += '  </div>';
        html += '  <button class="btn btn-outline-danger btn-sm" onclick="eliminar(' + l.id + ')">Quitar</button>';
        html += '</div>';
    }

    if (html == "") {
        html = "<p>Tu carrito está vacío.</p>";
    }

    document.getElementById("contenidoCarrito").innerHTML = html;
    document.getElementById("total").innerText = total;
    document.getElementById("contador").innerText = carrito.length;
}


function estaApartado(id) {
    if (usuario == null) {
        return false;
    }
    for (var i = 0; i < apartados.length; i++) {
        if (apartados[i].nmc == usuario.nmc && apartados[i].id == id) {
            return true;
        }
    }
    return false;
}


function apartar() {
    if (carrito.length == 0) {
        alert("Tu carrito está vacío. Agrega libros para apartarlos.");
        return;
    }

    for (var i = 0; i < carrito.length; i++) {
        apartados.push({ nmc: usuario.nmc, id: carrito[i].id });
    }

    carrito = [];
    guardarCarrito();
    guardarApartados();

    alert("¡Libros apartados! Los encontrarás en 'Mis apartados'.");
}


function quitarApartado(id) {
    for (var i = 0; i < apartados.length; i++) {
        if (apartados[i].nmc == usuario.nmc && apartados[i].id == id) {
            apartados.splice(i, 1);
            break;
        }
    }
    guardarApartados();
}


function pasarAlCarrito(id) {
    quitarApartado(id);
    carrito.push({ id: id });
    guardarCarrito();
}

function guardarApartados() {
    localStorage.setItem("apartados", JSON.stringify(apartados));
    mostrarApartados();
}

function mostrarApartados() {
    var html = "";
    var cantidad = 0;

    if (usuario != null) {
        for (var i = 0; i < apartados.length; i++) {
            // Mostrar solo los apartados de este alumno
            if (apartados[i].nmc != usuario.nmc) {
                continue;
            }

            var l = buscarLibro(apartados[i].id);
            if (l == undefined) {
                continue;
            }
            cantidad = cantidad + 1;

            html += '<div class="d-flex justify-content-between align-items-center border-bottom py-2">';
            html += '  <div>';
            html += '    <strong>' + l.titulo + '</strong><br>';
            html += '    <small>$' + l.precio + '</small>';
            html += '  </div>';
            html += '  <div>';
            html += '    <button class="btn btn-outline-success btn-sm" onclick="pasarAlCarrito(' + l.id + ')">Al carrito</button> ';
            html += '    <button class="btn btn-outline-danger btn-sm" onclick="quitarApartado(' + l.id + ')">Quitar</button>';
            html += '  </div>';
            html += '</div>';
        }
    }

    if (html == "") {
        html = "<p>No tienes libros apartados.</p>";
    }

    document.getElementById("contenidoApartados").innerHTML = html;
    document.getElementById("contadorApartados").innerText = cantidad;
}


mostrarLibros();
mostrarCarrito();
mostrarApartados();
