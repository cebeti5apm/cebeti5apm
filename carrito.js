Este código sirve para controlar el carrito de compras de la librería. Permite agregar libros, eliminar los que ya no se desean y vaciar el carrito por completo.
También calcula el precio total de los libros, muestra sus nombres y precios, y guarda la información en el navegador para que no se pierda al actualizar la página.

function agregar(id) {
    // Revisar si el libro ya está en el carrito
    for (var i = 0; i < carrito.length; i++) {
        if (carrito[i].id == id) {
            alert("Este libro ya está en tu carrito. No se puede agregar el mismo libro más de una vez.");
            return;
        }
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

function vaciarCarrito() {
    carrito = [];
    guardarCarrito();
}

function comprar() {
    if (carrito.length == 0) {
        alert("Tu carrito está vacío.");
        return;
    }
    alert("¡Gracias por tu compra! Total: $" + document.getElementById("total").innerText);
    vaciarCarrito();
}

function guardarCarrito() {
    localStorage.setItem("carrito", JSON.stringify(carrito));
    mostrarCarrito();
}

function buscarLibro(id) {
    for (var i = 0; i < libros.length; i++) {
        if (libros[i].id == id) {
            return libros[i];
        }
    }
}

function mostrarCarrito() {
    var html = "";
    var total = 0;

    for (var i = 0; i < carrito.length; i++) {
        var l = buscarLibro(carrito[i].id);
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


mostrarLibros();
mostrarCarrito();
