Es para controlar el proceso de pago de los libros, Primero verifica que el usuario haya iniciado sesión y que tenga libros en el carrito.
Después muestra un resumen de los libros, sus precios y el total a pagar también revisa que los datos de la tarjeta sean correctos, como el número y la fecha de vencimiento


var usuario = JSON.parse(localStorage.getItem("usuarioActual") || "null");
var carrito = JSON.parse(localStorage.getItem("carrito") || "[]");
var libros = [];
var total = 0;

if (usuario == null) {
   
    window.location.href = "login.html";
} else {
    libros = librosPorSemestre[parseInt(usuario.semestre)] || [];

    if (carrito.length == 0) {
        alert("Tu carrito está vacío.");
        window.location.href = "inicio.html";
    }
}

function buscarLibro(id) {
    for (var i = 0; i < libros.length; i++) {
        if (libros[i].id == id) {
            return libros[i];
        }
    }
}


function formatearTarjeta(campo) {
    var numeros = campo.value.replace(/[^0-9]/g, "");
    var grupos = numeros.match(/.{1,4}/g);

    if (grupos) {
        campo.value = grupos.join(" ");
    } else {
        campo.value = "";
    }
}

// Vencimiento: solo números y una diagonal después del mes (MM/AA)
function formatearFecha(campo) {
    var numeros = campo.value.replace(/[^0-9]/g, "");

    if (numeros.length > 2) {
        campo.value = numeros.substring(0, 2) + "/" + numeros.substring(2, 4);
    } else {
        campo.value = numeros;
    }
}


function mostrarResumen() {
    var html = "";

    for (var i = 0; i < carrito.length; i++) {
        var l = buscarLibro(carrito[i].id);
        if (l == undefined) {
            continue;
        }
        total = total + l.precio;

        html += '<div class="d-flex justify-content-between border-bottom py-2">';
        html += '  <span>' + l.titulo + '</span>';
        html += '  <strong>$' + l.precio + '</strong>';
        html += '</div>';
    }

    if (usuario != null) {
        document.getElementById("datosAlumno").innerText =
            usuario.nombre + " " + usuario.app + " - No. de control: " + usuario.nmc;
    }

    document.getElementById("resumen").innerHTML = html;
    document.getElementById("total").innerText = total;
    document.getElementById("totalBoton").innerText = total;
}

// se priocesa eol pago
var formularioPago = document.getElementById("pagoForm");

formularioPago.addEventListener("submit", function(event) {
    event.preventDefault();

    var titular = document.getElementById("titular").value.trim();
    var banco = document.getElementById("banco").value;
    var numero = document.getElementById("numero").value.replace(/ /g, "");
    var vencimiento = document.getElementById("vencimiento").value;

    
    if (banco == "") {
        alert("Selecciona el banco de tu tarjeta.");
        return;
    }

    
    if (numero.length != 16) {
        alert("El número de tarjeta debe tener 16 dígitos.");
        return;
    }

    
    var partes = vencimiento.split("/");

    if (partes.length != 2 || partes[1].length != 2) {
        alert("Escribe el vencimiento como MM/AA, por ejemplo 10/27.");
        return;
    }

    var mes = parseInt(partes[0]);
    var anio = 2000 + parseInt(partes[1]);

    if (mes < 1 || mes > 12) {
        alert("El mes del vencimiento no es válido (de 01 a 12).");
        return;
    }

    // Revisar que la tarjeta no esté vencida
    var hoy = new Date();

    if (anio < hoy.getFullYear() || (anio == hoy.getFullYear() && mes < hoy.getMonth() + 1)) {
        alert("La tarjeta está vencida.");
        return;
    }

    // Lista de lo libro comprados
    var titulos = [];
    for (var i = 0; i < carrito.length; i++) {
        var l = buscarLibro(carrito[i].id);
        if (l != undefined) {
            titulos.push(l.titulo);
        }
    }

    // Guarda el pedido
    var pedidos = JSON.parse(localStorage.getItem("pedidos") || "[]");

    pedidos.push({
        nmc: usuario.nmc,
        nombre: usuario.nombre,
        libros: titulos,
        total: total,
        banco: banco,
        tarjeta: "**** " + numero.slice(-4),
        titular: titular,
        fecha: new Date().toLocaleString()
    });

    localStorage.setItem("pedidos", JSON.stringify(pedidos));

    
    localStorage.removeItem("carrito");

    alert("¡Pago realizado con éxito!\nTitular: " + titular + "\nBanco: " + banco + "\nTotal: $" + total + "\nTarjeta: **** " + numero.slice(-4));
    window.location.href = "inicio.html";
});


mostrarResumen();
