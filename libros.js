<!--Este código sirve para organizar los libros disponibles en la librería según el semestre de los alumnos. Cada libro tiene un número de identificación, título, precio, imagen y color.
Los libros están separados desde primero hasta sexto semestre, para que cada alumno pueda ver únicamente los libros que le corresponden. También permite agregar nuevos libros o modificar los que ya existen.-->

var booksBySemester = {

    // First semester
    1: [
        { id: 101, title: "Mathematical Thinking 1", price: 300, image: "img/libro_matematicas1.jpeg", color: "#555555" },
        { id: 102, title: "Spanish 1", price: 300, image: "img/libro_español1.jpeg", color: "#5b2a86" },
        { id: 103, title: "Natural Sciences 1", price: 300, image: "img/libro_ciencias1.jpeg", color: "#2e8b57" },
        { id: 104, title: "Philosophical Thinking and Humanities 1", price: 300, image: "img/libro_humanidades1.jpeg", color: "#4a2a7a" },
        { id: 105, title: "English 1", price: 300, image: "img/libro_ingles1.jpeg", color: "#c2185b" },
        { id: 106, title: "Social Sciences 1", price: 300, image: "img/libro_sociales1.jpeg", color: "#b8860b" }
    ],

    // Second semester
    2: [
        { id: 201, title: "Spanish 2", price: 300, image: "img/libro_español2.jpeg", color: "#5b2a86" },
        { id: 202, title: "Social Sciences 2", price: 300, image: "img/libro_sociales2.gif", color: "#b8860b" },
        { id: 203, title: "Digital Culture 2", price: 300, image: "img/libro_cdigital1(2).jpeg", color: "#1976d2" },
        { id: 204, title: "English 2", price: 300, image: "img/libro_ingles2.gif", color: "#c2185b" },
        { id: 205, title: "Natural Sciences 2", price: 300, image: "img/libro_ciencias2.jpeg", color: "#2e8b57" },
        { id: 206, title: "Mathematical Thinking 2", price: 300, image: "img/libro_matematicas2.jpeg", color: "#555555" }
    ],

    // Third semester
    3: [
        { id: 301, title: "Spanish 3", price: 300, image: "img/libro_español3.jpeg", color: "#5b2a86" },
        { id: 302, title: "Mathematical Thinking 3", price: 300, image: "img/libro_matematicas3.png", color: "#555555" },
        { id: 303, title: "Natural Sciences 3", price: 300, image: "img/libro_ciencias3.jpeg", color: "#2e8b57" },
        { id: 304, title: "Philosophical Thinking and Humanities 3", price: 300, image: "img/libro_humanidades3.jpeg", color: "#4a2a7a" },
        { id: 305, title: "English 3", price: 300, image: "img/libro_ingles3.webp", color: "#c2185b" }
    ],

    // Fourth semester
    4: [
        { id: 401, title: "Mathematical Thinking 4", price: 300, image: "img/libro_matematicas4.webp", color: "#555555" },
        { id: 402, title: "Natural Sciences 4", price: 300, image: "img/libro_ciencias4.webp", color: "#2e8b57" },
        { id: 403, title: "Social Sciences 4", price: 300, image: "img/libro_sociales4.webp", color: "#b8860b" },
        { id: 404, title: "History 4", price: 300, image: "img/libro_historia4.webp", color: "#5b2a86" },
        { id: 405, title: "English 4", price: 300, image: "img/libro_ingles4.gif", color: "#c2185b" }
    ],

    // Fifth semester
    5: [
        { id: 501, title: "Historical Awareness II", price: 350, image: "img/libro_de_historia.webp", color: "#5b2a86" },
        { id: 502, title: "Management Applications", price: 320, image: "img/libro_de_administracion.png", color: "#4a2a7a" },
        { id: 503, title: "Energy in Everyday Life Processes", price: 280, image: "img/libro_de_energia.gif", color: "#2e8b57" },
        { id: 504, title: "Selected Topics in Mathematics 2", price: 300, image: "img/libro_de_matematicas.webp", color: "#555555" },
        { id: 505, title: "Boarding Pass 5", price: 390, image: "img/libro_de_ingles.webp", color: "#c2185b" }
    ],

    // Sixth semester
    6: [
        // Space to add books
    ]

};
