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

        tecnologiaPremium: "TECNOLOGÍA PREMIUM",
        serviciosConectados: "Servicios Conectados",

        remoteConect: "Remote Connect",
        descripcionRemoteConect: "Monta tus cosas y sal a pasear, porque con el Monitor de Vista Panorámica (PVM) tienes una vista completa de 360 grados del vehículo con una línea de enganche de remolque. Esto provee visibilidad adicional y una mejor guía en reversa para enganchar un remolque o para estacionarte.",

        wifiConnect: "WiFi Connect",
        descripcionWifiConnect: "Para abrir la compuerta posterior eléctrica manos libres disponible, mueve tu pie debajo del centro del paragolpes trasero. Si se detecta tu llave inteligente, la compuerta se abrirá automáticamente. Cuando termines, solo presiona el botón de cerrar y bloquear para asegurar el vehículo.",

        safetyConect: "Safety Connect",
        descripcionSafetyConect: "Cuando la puerta está cerrada, los estribos extensibles eléctricamente disponibles permanecen ocultos. Al abrir la puerta se despliegan automáticamente para facilitar la entrada y salida del vehículo."
    },

    en: {

        navInicio: "HOME",
        navCatalogo: "CATALOG",
        navRecursos: "RESOURCES",
        navContacto: "CONTACT",

        tecnologiaPremium: "PREMIUM TECHNOLOGY",
        serviciosConectados: "Connected Services",

        remoteConect: "Remote Connect",
        descripcionRemoteConect: "Load your gear and head out with confidence. The Panoramic View Monitor (PVM) provides a full 360-degree view around the vehicle along with a trailer hitch guide. This offers extra visibility and makes reversing, parking and hitching a trailer much easier.",

        wifiConnect: "WiFi Connect",
        descripcionWifiConnect: "To open the available hands-free power liftgate, simply move your foot beneath the center of the rear bumper. If your Smart Key is detected, the liftgate opens automatically. When you're finished, press the close-and-lock button to secure the vehicle.",

        safetyConect: "Safety Connect",
        descripcionSafetyConect: "When the doors are closed, the available power running boards stay hidden. As soon as a door is opened, they automatically extend to provide easier access in and out of the vehicle."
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
