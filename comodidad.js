// ===============================
// BOTONES
// ===============================

const btnES = document.getElementById("idiomaBtnEs");
const btnEN = document.getElementById("idiomaBtnEN");

// ===============================
// TRADUCCIONES
// ===============================

const traducciones = {

    es: {

        navInicio: "INICIO",
        navCatalogo: "CATÁLOGO",
        navRecursos: "RECURSOS",
        navContacto: "CONTACTO",

        tecnologiapremium: "TECNOLOGÍA PREMIUM",
        comodidadconveniencia: "Comodidad y Conveniencia",

        monitorpanoramico: "Monitor de vista panorámica",
        "descripcion-monitorpanoramico": "Monta tus cosas y sal a pasear, porque con el Monitor de Vista Panorámica (PVM) tienes una vista completa de 360 grados del vehículo con una línea de enganche de remolque. Esto provee visibilidad adicional y una mejor guía en reversa para enganchar un remolque o para estacionarte.",

        compuertamanoslibres: "Compuerta manos libres",
        "descripcion-compuertamanoslibres": "Para abrir la compuerta posterior eléctrica manos libres disponible, mueve tu pie debajo del centro del paragolpes trasero. Si se detecta tu control de llave inteligente, la compuerta eléctrica se abrirá automáticamente. Cuando termines, solo presiona el botón de cerrar y bloquear, y la Sequoia cerrará la compuerta y le pondrá seguro a todas tus puertas automáticamente.",

        estriboselectricos: "Estribos extensibles eléctricamente",
        "descripcion-estriboselectricos": "Cuando la puerta está cerrada, los estribos extensibles eléctricamente disponibles están escondidos, luego se mueven a su posición al abrir la puerta para que puedas entrar y salir cómodamente de tu Sequoia."

    },

    en: {

        navInicio: "HOME",
        navCatalogo: "CATALOG",
        navRecursos: "RESOURCES",
        navContacto: "CONTACT",

        tecnologiapremium: "PREMIUM TECHNOLOGY",
        comodidadconveniencia: "Comfort & Convenience",

        monitorpanoramico: "Panoramic View Monitor",
        "descripcion-monitorpanoramico": "Load up and head out with confidence. The Panoramic View Monitor (PVM) provides a full 360-degree view around the vehicle along with a trailer hitch guide, giving you extra visibility for parking and reversing.",

        compuertamanoslibres: "Hands-Free Power Liftgate",
        "descripcion-compuertamanoslibres": "To open the available hands-free power liftgate, simply move your foot beneath the center of the rear bumper. When your Smart Key is detected, the liftgate opens automatically. Press the close-and-lock button when you're done to secure the vehicle.",

        estriboselectricos: "Power Running Boards",
        "descripcion-estriboselectricos": "When the doors are closed, the available power running boards stay hidden. They automatically extend when a door is opened, making it easier to enter and exit your Sequoia."

    }

};

// ===============================
// CAMBIAR IDIOMA
// ===============================

function cambiarIdioma(idioma) {

    const textos = traducciones[idioma];

    for (const id in textos) {

        const elemento = document.getElementById(id);

        if (elemento) {
            elemento.innerHTML = textos[id];
        }

    }

}

// ===============================
// EVENTOS
// ===============================

btnES.addEventListener("click", () => {
    cambiarIdioma("es");
    localStorage.setItem("idioma", "es");
});

btnEN.addEventListener("click", () => {
    cambiarIdioma("en");
    localStorage.setItem("idioma", "en");
});

// ===============================
// IDIOMA GUARDADO
// ===============================

const idioma = localStorage.getItem("idioma") || "es";
cambiarIdioma(idioma);