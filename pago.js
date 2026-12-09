Es para controlar el proceso de pago de los libros, Primero verifica que el usuario haya iniciado sesión y que tenga libros en el carrito.
Después muestra un resumen de los libros, sus precios y el total a pagar también revisa que los datos de la tarjeta sean correctos, como el número y la fecha de vencimiento


var user = JSON.parse(localStorage.getItem("currentUser") || "null");
var cart = JSON.parse(localStorage.getItem("cart") || "[]");
var books = [];
var total = 0;

if (user == null) {

    window.location.href = "login.html";

} else {

    books = booksBySemester[parseInt(user.semester)] || [];

    if (cart.length == 0) {
        alert("Your cart is empty.");
        window.location.href = "home.html";
    }
}

function findBook(id) {
    for (var i = 0; i < books.length; i++) {
        if (books[i].id == id) {
            return books[i];
        }
    }
}

function formatCardNumber(field) {
    var numbers = field.value.replace(/[^0-9]/g, "");
    var groups = numbers.match(/.{1,4}/g);

    if (groups) {
        field.value = groups.join(" ");
    } else {
        field.value = "";
    }
}

// Expiration date: numbers only and a slash after the month (MM/YY)
function formatDate(field) {
    var numbers = field.value.replace(/[^0-9]/g, "");

    if (numbers.length > 2) {
        field.value = numbers.substring(0, 2) + "/" + numbers.substring(2, 4);
    } else {
        field.value = numbers;
    }
}

function showSummary() {
    var html = "";

    for (var i = 0; i < cart.length; i++) {
        var book = findBook(cart[i].id);

        if (book == undefined) {
            continue;
        }

        total = total + book.price;

        html += '<div class="d-flex justify-content-between border-bottom py-2">';
        html += '  <span>' + book.title + '</span>';
        html += '  <strong>$' + book.price + '</strong>';
        html += '</div>';
    }

    if (user != null) {
        document.getElementById("studentData").innerText =
            user.name + " " + user.lastName + " - Student ID: " + user.studentID;
    }

    document.getElementById("summary").innerHTML = html;
    document.getElementById("total").innerText = total;
    document.getElementById("buttonTotal").innerText = total;
}

// Process the payment
var paymentForm = document.getElementById("paymentForm");

paymentForm.addEventListener("submit", function(event) {
    event.preventDefault();

    var cardholder = document.getElementById("cardholder").value.trim();
    var bank = document.getElementById("bank").value;
    var number = document.getElementById("number").value.replace(/ /g, "");
    var expiration = document.getElementById("expiration").value;

    if (bank == "") {
        alert("Select your card's bank.");
        return;
    }

    if (number.length != 16) {
        alert("The card number must have 16 digits.");
        return;
    }

    var parts = expiration.split("/");

    if (parts.length != 2 || parts[1].length != 2) {
        alert("Enter the expiration date as MM/YY, for example 10/27.");
        return;
    }

    var month = parseInt(parts[0]);
    var year = 2000 + parseInt(parts[1]);

    if (month < 1 || month > 12) {
        alert("The expiration month is invalid (from 01 to 12).");
        return;
    }

    // Check if the card has expired
    var today = new Date();

    if (year < today.getFullYear() || (year == today.getFullYear() && month < today.getMonth() + 1)) {
        alert("The card has expired.");
        return;
    }

    // List of purchased book titles
    var titles = [];

    for (var i = 0; i < cart.length; i++) {
        var book = findBook(cart[i].id);

        if (book != undefined) {
            titles.push(book.title);
        }
    }

    // Save the order
    var orders = JSON.parse(localStorage.getItem("orders") || "[]");

    orders.push({
        studentID: user.studentID,
        name: user.name,
        books: titles,
        total: total,
        bank: bank,
        card: "**** " + number.slice(-4),
        cardholder: cardholder,
        date: new Date().toLocaleString()
    });

    localStorage.setItem("orders", JSON.stringify(orders));

    localStorage.removeItem("cart");

    alert("Payment completed successfully!\nCardholder: " + cardholder + "\nBank: " + bank + "\nTotal: $" + total + "\nCard: **** " + number.slice(-4));

    window.location.href = "home.html";
});

showSummary();
