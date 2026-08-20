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

        navinicio: "INICIO",
        navcatalogo: "CATÁLOGO",
        navrecursos: "RECURSOS",
        navcontacto: "CONTACTO",

        retroceder: "< Volver al catálogo",

        "titulo-sequoia": "Prius 2027",
        msrp: "MSRP Inicial: $28,755",

        "descripcion-sequoia": "Estilo Moderno",
        "descripcion-sequoia2": "Posibilidades Infinitas",

        "cambia-color": "< Cambia el color >",

        "descripcion-prius2": "Estilo que electrifica",

        interiorTab: "INTERIOR",
        exteriorTab: "EXTERIOR",
        "360Tab": "VISTA 360°",
        "vista-360": "VISTA 360°",

        aprende: "Tecnología que te guía",
        audio: "Audio Multimedia",
        conduccion: "Comodidad y conveniencia",
        safety: "Safety Sense 2.5",
        servicios: "Servicios conectados"
    },

    en: {

        navinicio: "HOME",
        navcatalogo: "CATALOG",
        navrecursos: "RESOURCES",
        navcontacto: "CONTACT",

        retroceder: "< Back to Catalog",

        "titulo-sequoia": "Prius 2027",
        msrp: "Starting MSRP: $28,755",

        "descripcion-sequoia": "Modern Style",
        "descripcion-sequoia2": "Infinite Possibilities",

        "cambia-color": "< Change Color >",

        "descripcion-prius2": "Style That Electrifies",

        interiorTab: "INTERIOR",
        exteriorTab: "EXTERIOR",
        "360Tab": "360° VIEW",
        "vista-360": "360° VIEW",

        aprende: "Technology That Guides You",
        audio: "Audio Multimedia",
        conduccion: "Comfort & Convenience",
        safety: "Safety Sense 2.5",
        servicios: "Connected Services"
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
// CARGAR IDIOMA GUARDADO
// ===============================

const idiomaGuardado = localStorage.getItem("idioma") || "es";
cambiarIdioma(idiomaGuardado);

//==========================
// TABS INTERIOR / EXTERIOR / 360
//==========================

const tabs = document.querySelectorAll(".tab");
const contenidos = document.querySelectorAll(".contenido");

tabs.forEach(tab => {

    tab.addEventListener("click", () => {

        tabs.forEach(boton => {
            boton.classList.remove("active");
        });

        contenidos.forEach(panel => {
            panel.classList.remove("active");
        });

        tab.classList.add("active");

        const panel = document.getElementById(tab.dataset.tab);

        panel.classList.add("active");

        panel.animate(
            [
                {
                    opacity: 0,
                    transform: "translateY(20px)"
                },
                {
                    opacity: 1,
                    transform: "translateY(0)"
                }
            ],
            {
                duration: 350,
                easing: "ease"
            }
        );

    });

});

//==========================
// CAMBIO DE COLOR
//==========================

function changeColor(image, button){

    document.getElementById("carImage").src = image;

    document.querySelectorAll(".color").forEach(color => {

        color.classList.remove("active");

    });

    button.classList.add("active");

}
//==========================
// EFECTO HOVER
//==========================

const imagenes = document.querySelectorAll("img");

imagenes.forEach(img => {

    img.addEventListener("mouseenter", () => {

        img.style.transform = "scale(1.05)";

    });

    img.addEventListener("mouseleave", () => {

        img.style.transform = "scale(1)";

    });

});