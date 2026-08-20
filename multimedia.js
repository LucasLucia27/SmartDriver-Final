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
        descripcion: "Audio Multimedia",

        remoteConect: "Apple CarPlay<sup>®</sup> inalámbrico",
        descripcionRemoteConect: "¡Simplifica tu vida con una interfaz conocida! Con la compatibilidad inalámbrica de Apple CarPlay<sup>®</sup> de la Sequoia, puedes usar tu iPhone<sup>®</sup> compatible con el sistema de audio multimedia para obtener direcciones, hacer llamadas, enviar y recibir mensajes y escuchar música mientras mantienes tu concentración detrás del volante.",

        wifiConnect: "Android Auto<sup>™</sup> inalámbrico",
        descripcionWifiConnect: "Mantente conectado en el camino. Cuando emparejas tu teléfono Android<sup>™</sup> compatible con el sistema de audio multimedia, la compatibilidad con Android Auto<sup>™</sup> te permite recibir alertas de tráfico en tiempo real, hacer y recibir llamadas telefónicas, escuchar tu música favorita y más.",

        safetyConect: "Sistema JBL<sup>®</sup> Premium Audio",
        descripcionSafetyConect: "Amplifica tus viajes con el sistema de sonido JBL<sup>®</sup> Premium Audio disponible de la Sequoia. Con 14 bocinas, el sistema de audio de 800 vatios está equipado con un subwoofer y amplificador que proporciona un sonido fenomenal y te hace sentir como en primera fila."

    },

    en: {

        navInicio: "HOME",
        navCatalogo: "CATALOG",
        navRecursos: "RESOURCES",
        navContacto: "CONTACT",

        tecnologiaPremium: "PREMIUM TECHNOLOGY",
        descripcion: "Audio Multimedia",

        remoteConect: "Wireless Apple CarPlay<sup>®</sup>",
        descripcionRemoteConect: "Simplify your drive with a familiar interface. Sequoia's wireless Apple CarPlay<sup>®</sup> compatibility lets you use your compatible iPhone<sup>®</sup> to get directions, make calls, send and receive messages, and enjoy your favorite music while staying focused on the road.",

        wifiConnect: "Wireless Android Auto<sup>™</sup>",
        descripcionWifiConnect: "Stay connected wherever you go. Pair your compatible Android<sup>™</sup> phone with the multimedia system to access real-time traffic updates, make and receive calls, listen to your favorite music and much more.",

        safetyConect: "JBL<sup>®</sup> Premium Audio System",
        descripcionSafetyConect: "Enhance every journey with the available JBL<sup>®</sup> Premium Audio System. Featuring 14 speakers, an 800-watt amplifier and a powerful subwoofer, it delivers an immersive, concert-like listening experience."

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