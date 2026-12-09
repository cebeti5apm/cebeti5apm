<!--Este código sirve para controlar el funcionamiento de la librería. Primero verifica que el usuario haya iniciado sesión y muestra su nombre, semestre y especialidad.
    Después carga los libros que le corresponden según su semestre y permite buscarlos.
    También controla el carrito de compras, donde se pueden agregar o quitar libros, calcular el total y pasar a la página de pago.-->


var user = JSON.parse(localStorage.getItem("currentUser") || "null");
var books = [];

if (user == null) {
    window.location.href = "login.html";
} else {
    document.getElementById("welcome").innerText =
        "Welcome " + user.name + " - Semester: " + user.semester + " - Specialty: " + user.specialty;

    books = booksBySemester[parseInt(user.semester)] || [];

    if (books.length == 0) {
        alert("There are currently no books available for your semester.");
        window.location.href = "login.html";
    }
}

function closeSession() {
    localStorage.removeItem("currentUser");
    localStorage.removeItem("cart");
}

var cart = JSON.parse(localStorage.getItem("cart") || "[]");
var reservations = JSON.parse(localStorage.getItem("reservations") || "[]");

var searchText = "";

// DISPLAY BOOKS
function displayBooks() {
    var html = "";

    for (var i = 0; i < books.length; i++) {
        var book = books[i];

        if (book.title.toLowerCase().indexOf(searchText.toLowerCase()) == -1) {
            continue;
        }

        html += '<div class="col-12 col-sm-6 col-xl-4">';
        html += '  <div class="card book-card">';
        html += '    <div class="cover" style="background:' + book.color + '">';
        html += '      ' + book.title;
        html += '      <img src="' + book.image + '" onerror="this.style.display=\'none\'">';
        html += '    </div>';
        html += '    <div class="card-body">';
        html += '      <h6 class="card-title">' + book.title + '</h6>';
        html += '      <p class="price mt-2">$' + book.price + '</p>';
        html += '      <button class="btn btn-outline-success btn-sm w-100" onclick="addToCart(' + book.id + ')">Add to Cart</button>';
        html += '    </div>';
        html += '  </div>';
        html += '</div>';
    }

    if (html == "") {
        html = '<p class="text-white text-center">No books found.</p>';
    }

    document.getElementById("bookList").innerHTML = html;
}

function searchBooks() {
    searchText = document.getElementById("searchBox").value;
    displayBooks();
}

function findBook(id) {
    for (var i = 0; i < books.length; i++) {
        if (books[i].id == id) {
            return books[i];
        }
    }
}

// SHOPPING CART
function addToCart(id) {

    for (var i = 0; i < cart.length; i++) {
        if (cart[i].id == id) {
            alert("This book is already in your cart.");
            return;
        }
    }

    if (isReserved(id)) {
        alert("This book is already reserved. Move it to your cart from 'My Reservations'.");
        return;
    }

    cart.push({ id: id });
    saveCart();
}

function removeFromCart(id) {
    for (var i = 0; i < cart.length; i++) {
        if (cart[i].id == id) {
            cart.splice(i, 1);
            break;
        }
    }

    saveCart();
}

function goToPayment() {
    if (cart.length == 0) {
        alert("Your cart is empty.");
        return;
    }

    window.location.href = "pago.html";
}

function saveCart() {
    localStorage.setItem("cart", JSON.stringify(cart));
    displayCart();
}

function displayCart() {
    var html = "";
    var total = 0;

    for (var i = 0; i < cart.length; i++) {
        var book = findBook(cart[i].id);

        if (book == undefined) {
            continue;
        }

        total = total + book.price;

        html += '<div class="d-flex justify-content-between align-items-center border-bottom py-2">';
        html += '  <div>';
        html += '    <strong>' + book.title + '</strong><br>';
        html += '    <small>$' + book.price + '</small>';
        html += '  </div>';
        html += '  <button class="btn btn-outline-danger btn-sm" onclick="removeFromCart(' + book.id + ')">Remove</button>';
        html += '</div>';
    }

    if (html == "") {
        html = "<p>Your cart is empty.</p>";
    }

    document.getElementById("cartContent").innerHTML = html;
    document.getElementById("total").innerText = total;
    document.getElementById("counter").innerText = cart.length;
}

// RESERVED BOOKS
function isReserved(id) {
    if (user == null) {
        return false;
    }

    for (var i = 0; i < reservations.length; i++) {
        if (reservations[i].controlNumber == user.controlNumber &&
            reservations[i].id == id) {
            return true;
        }
    }

    return false;
}

function reserveBooks() {
    if (cart.length == 0) {
        alert("Your cart is empty. Add books to reserve them.");
        return;
    }

    for (var i = 0; i < cart.length; i++) {
        reservations.push({
            controlNumber: user.controlNumber,
            id: cart[i].id
        });
    }

    cart = [];

    saveCart();
    saveReservations();

    alert("Books successfully reserved! You can find them in 'My Reservations'.");
}

function removeReservation(id) {
    for (var i = 0; i < reservations.length; i++) {
        if (reservations[i].controlNumber == user.controlNumber &&
            reservations[i].id == id) {

            reservations.splice(i, 1);
            break;
        }
    }

    saveReservations();
}

function moveToCart(id) {
    if (cart.some(item => item.id == id)) {
        alert("This book is already in your cart.");
        return;
    }

    removeReservation(id);
    cart.push({ id: id });
    saveCart();
}

function saveReservations() {
    localStorage.setItem("reservations", JSON.stringify(reservations));
    displayReservations();
}

function displayReservations() {
    var html = "";
    var quantity = 0;

    if (user != null) {
        for (var i = 0; i < reservations.length; i++) {

            if (reservations[i].controlNumber != user.controlNumber) {
                continue;
            }

            var book = findBook(reservations[i].id);

            if (book == undefined) {
                continue;
            }

            quantity++;

            html += '<div class="d-flex justify-content-between align-items-center border-bottom py-2">';
            html += '  <div>';
            html += '    <strong>' + book.title + '</strong><br>';
            html += '    <small>$' + book.price + '</small>';
            html += '  </div>';
            html += '  <div>';
            html += '    <button class="btn btn-outline-success btn-sm" onclick="moveToCart(' + book.id + ')">Add to Cart</button> ';
            html += '    <button class="btn btn-outline-danger btn-sm" onclick="removeReservation(' + book.id + ')">Remove</button>';
            html += '  </div>';
            html += '</div>';
        }
    }

    if (html == "") {
        html = "<p>You have no reserved books.</p>";
    }

    document.getElementById("reservedContent").innerHTML = html;
    document.getElementById("reservedCounter").innerText = quantity;
}

// INITIALIZE PAGE
displayBooks();
displayCart();
displayReservations();
