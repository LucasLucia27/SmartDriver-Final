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
        serviciosConectados: "Toyota Safety Sense 2.5",

        remoteConect: "Sistema precolisión con detector de peatones",
        descripcionRemoteConect: "El PCS con PD te puede alertar de posibles colisiones y podría aplicar los frenos automáticamente.",

        wifiConnect: "Control automático de la velocidad",
        descripcionWifiConnect: "El DRCC ayuda a mantener una distancia predeterminada con el vehículo que va delante de ti, desde velocidades en carretera hasta una parada completa.",

        safetyConect: "Asistente de manejo en carril con dirección asistida",
        descripcionSafetyConect: "El LDA con SA te puede alertar sobre salidas involuntarias del carril y realizar correcciones menores en la dirección para ayudarte a mantenerte en el carril."
    },

    en: {

        navInicio: "HOME",
        navCatalogo: "CATALOG",
        navRecursos: "RESOURCES",
        navContacto: "CONTACT",

        tecnologiaPremium: "PREMIUM TECHNOLOGY",
        serviciosConectados: "Toyota Safety Sense 2.5",

        remoteConect: "Pre-Collision System with Pedestrian Detection",
        descripcionRemoteConect: "PCS with Pedestrian Detection can warn you of potential collisions and may automatically apply the brakes.",

        wifiConnect: "Dynamic Radar Cruise Control",
        descripcionWifiConnect: "DRCC helps maintain a preset distance from the vehicle ahead, from highway speeds to a complete stop.",

        safetyConect: "Lane Departure Alert with Steering Assist",
        descripcionSafetyConect: "LDA with Steering Assist can alert you when you unintentionally leave your lane and provide gentle steering corrections to help keep you centered."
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