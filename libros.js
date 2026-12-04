Este código sirve para organizar los libros disponibles en la librería según el semestre de los alumnos. Cada libro tiene un número de identificación, título, precio, imagen y color.
Los libros están separados desde primero hasta sexto semestre, para que cada alumno pueda ver únicamente los libros que le corresponden. También permite agregar nuevos libros o modificar los que ya existen.

var librosPorSemestre = {

    // primer semestre
    1: [
        { id: 101, titulo: "Pensamiento Matemático 1", precio: 300, imagen: "img/libro_matematicas1.jpeg", color: "#555555" },
        { id: 102, titulo: "Español 1", precio: 300, imagen: "img/libro_español1.jpeg", color: "#5b2a86" },
        { id: 103, titulo: "Ciencias Naturales 1", precio: 300, imagen: "img/libro_ciencias1.jpeg", color: "#2e8b57" },
        { id: 104, titulo: "Pensamiento Filosófico y Humanidades 1", precio: 300, imagen: "img/libro_humanidades1.jpeg", color: "#4a2a7a" },
        { id: 105, titulo: "Inglés 1", precio: 300, imagen: "img/libro_ingles1.jpeg", color: "#c2185b" },
        { id: 106, titulo: "Ciencias Sociales 1", precio: 300, imagen: "img/libro_sociales1.jpeg", color: "#b8860b" }
    ],

    // segundo semestre
    2: [
        { id: 201, titulo: "Español 2", precio: 300, imagen: "img/libro_español2.jpeg", color: "#5b2a86" },
        { id: 202, titulo: "Ciencias Sociales 2", precio: 300, imagen: "img/libro_sociales2.gif", color: "#b8860b" },
        { id: 203, titulo: "Cultura Digital 2", precio: 300, imagen: "img/libro_cdigital1(2).jpeg", color: "#1976d2" },
        { id: 204, titulo: "Inglés 2", precio: 300, imagen: "img/libro_ingles2.gif", color: "#c2185b" },
        { id: 205, titulo: "Ciencias Naturales 2", precio: 300, imagen: "img/libro_ciencias2.jpeg", color: "#2e8b57" },
        { id: 206, titulo: "Pensamiento Matemático 2", precio: 300, imagen: "img/libro_matematicas2.jpeg", color: "#555555" }
    ],

    // tercer semestre
    3: [
        { id: 301, titulo: "Español 3", precio: 300, imagen: "img/libro_español3.jpeg", color: "#5b2a86" },
        { id: 302, titulo: "Pensamiento Matemático 3", precio: 300, imagen: "img/libro_matematicas3.png", color: "#555555" },
        { id: 303, titulo: "Ciencias Naturales 3", precio: 300, imagen: "img/libro_ciencias3.jpeg", color: "#2e8b57" },
        { id: 304, titulo: "Pensamiento Filosófico y Humanidades 3", precio: 300, imagen: "img/libro_humanidades3.jpeg", color: "#4a2a7a" },
        { id: 305, titulo: "Inglés 3", precio: 300, imagen: "img/libro_ingles3.webp", color: "#c2185b" }
    ],

    // cuarto semestre
    4: [
        { id: 401, titulo: "Pensamiento Matemático 4", precio: 300, imagen: "img/libro_matematicas4.webp", color: "#555555" },
        { id: 402, titulo: "Ciencias Naturales 4", precio: 300, imagen: "img/libro_ciencias4.webp", color: "#2e8b57" },
        { id: 403, titulo: "Ciencias Sociales 4", precio: 300, imagen: "img/libro_sociales4.webp", color: "#b8860b" },
        { id: 404, titulo: "Historia 4", precio: 300, imagen: "img/libro_historia4.webp", color: "#5b2a86" },
        { id: 405, titulo: "Inglés 4", precio: 300, imagen: "img/libro_ingles4.gif", color: "#c2185b" }
    ],

    // quinto semestre
    5: [
        { id: 501, titulo: "Conciencia Histórica II", precio: 350, imagen: "img/libro_de_historia.webp", color: "#5b2a86" },
        { id: 502, titulo: "Aplicaciones de Administración", precio: 320, imagen: "img/libro_de_administracion.png", color: "#4a2a7a" },
        { id: 503, titulo: "La energía en los procesos de la vida diaria", precio: 280, imagen: "img/libro_de_energia.gif", color: "#2e8b57" },
        { id: 504, titulo: "Temas selectos de matemáticas 2", precio: 300, imagen: "img/libro_de_matematicas.webp", color: "#555555" },
        { id: 505, titulo: "Boarding Pass 5", precio: 390, imagen: "img/libro_de_ingles.webp", color: "#c2185b" }
    ],

    // sexto semestre
    6: [
        //  espacio para agregar los libros
    ]

};
