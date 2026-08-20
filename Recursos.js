document.getElementById("cardTalleres").addEventListener("click", () => {
    window.location.href = "talleres-recursos2.html";
});

document.getElementById("cardConcesionarios").addEventListener("click", () => {
    window.location.href = "concesionarios-recursos.html";
});

document.getElementById("cardGasolineras").addEventListener("click", () => {
    window.location.href = "gasolineras-recursos2.html";
});

document.getElementById("cardCentros").addEventListener("click", () => {
    window.location.href = "centros-recursos2.html";
});

document.getElementById("cardLlantas").addEventListener("click", () => {
    window.location.href = "Llantas y repuestos.html";
});

// =====================================================
// NOTA: la lógica del mapa de servicios (Leaflet) vive
// en el archivo aparte "mapa-servicios.js", no aquí.
// =====================================================

/// ===============================
// BOTONES DE IDIOMA
// ===============================

const btnES = document.getElementById("idiomaBtnEs");
const btnEN = document.getElementById("idiomaBtnEN");

// ===============================
// TRADUCCIONES
// ===============================

const traducciones = {

    es: {

        // NAVBAR
        navInicio: "INICIO",
        navCatalogo: "CATÁLOGO",
        navRecursos: "RECURSOS",
        navContacto: "CONTACTO",

        // HERO
        recursos: "RECURSOS AUTOMOTRICES",
        texto: "Servicios, herramientas y conocimientos para cualquier conductor.",

        // BÚSQUEDA
        busqueda: "Busca talleres, trámites, servicios o artículos...",

        // ACCESOS RÁPIDOS
        acceso: "ACCESOS RÁPIDOS",

        talleres: "TALLERES",
        texto2: "Encuentra talleres cerca de ti",

        concesionarios: "CONCESIONARIOS",
        texto3: "Explora marcas y concesionarios",

        gasolineras: "GASOLINERAS",
        texto4: "Ubicaciones y precios de combustible",

        centros: "CENTROS DE CARGA",
        texto5: "Estaciones de carga para vehículos eléctricos",

        Llantas: "LLANTAS Y REPUESTOS",
        texto6: "Tiendas y servicios especializados",

        // APRENDE SOBRE VEHÍCULOS
        aprende: "APRENDE SOBRE VEHÍCULOS",

        mantenimiento: "Mantenimiento Básico",
        conduccion: "Conducción y Seguridad",
        compra: "Compra y Venta",
        leyes: "Leyes y Normativas",

        // MAPA
        tituloMapaServicios: "MAPA DE SERVICIOS",
        buscarMapaTop: "Buscar en Google Maps",
        buscarMapaBottom: "Buscar talleres, concesionarios, gasolinerías...",

        tituloFiltro: "¿Qué deseas buscar?",

        talleres2: "Talleres",
        gasolinera2: "Gasolinería",
        centros2: "Centros de carga",
        concesionario2: "Concesionarios",
        repuesto2: "Repuestos",

        btnAbrirMapa: "Abrir mapa interactivo",

        // NOTICIAS Y EMERGENCIAS
        tituloNoticias: "NOTICIAS Y EMERGENCIAS",
        tituloNoticiasAuto: "NOTICIAS AUTOMOTRICES",
        verTodasNoticias: "Ver todas",
        tituloEmergencia: "¿EMERGENCIA EN LA VÍA?",
        textoEmergencia: "Estamos para ayudarte",
        btnLlamar: "Llamar Ahora",

        // CONTACTO
        contactoTitle: "Estamos para ayudarte",
        contactoDescription:
            "¿Tienes preguntas o deseas más información sobre nuestros vehículos y servicios?",

        direccionTitle: "Dirección",
        direccionDescription: "Centro Supérate David FEGRJ",

        telefono: "Teléfono",
        correo: "Correo",

        // FOOTER
        conduce: "Conduce informado, llega seguro",
        copy: "Copyright@SmartDriver",
        dias: "Lunes a Viernes"

    },

    en: {

        // NAVBAR
        navInicio: "HOME",
        navCatalogo: "CATALOG",
        navRecursos: "RESOURCES",
        navContacto: "CONTACT",

        // HERO
        recursos: "AUTOMOTIVE RESOURCES",
        texto: "Services, tools and knowledge for every driver.",

        // BÚSQUEDA
        busqueda: "Search for workshops, procedures, services or articles...",

        // ACCESOS RÁPIDOS
        acceso: "QUICK ACCESS",

        talleres: "WORKSHOPS",
        texto2: "Find workshops near you",

        concesionarios: "DEALERSHIPS",
        texto3: "Explore brands and dealerships",

        gasolineras: "GAS STATIONS",
        texto4: "Fuel locations and prices",

        centros: "CHARGING STATIONS",
        texto5: "Charging stations for electric vehicles",

        Llantas: "TIRES AND PARTS",
        texto6: "Specialized stores and services",

        // APRENDE SOBRE VEHÍCULOS
        aprende: "LEARN ABOUT VEHICLES",

        mantenimiento: "Basic Maintenance",
        conduccion: "Driving and Safety",
        compra: "Buying and Selling",
        leyes: "Laws and Regulations",

        // MAPA
        tituloMapaServicios: "SERVICE MAP",
        buscarMapaTop: "Search on Google Maps",
        buscarMapaBottom: "Search for workshops, dealerships, gas stations...",

        tituloFiltro: "What are you looking for?",

        talleres2: "Workshops",
        gasolinera2: "Gas Stations",
        centros2: "Charging Stations",
        concesionario2: "Dealerships",
        repuesto2: "Parts",

        btnAbrirMapa: "Open interactive map",

        // NOTICIAS Y EMERGENCIAS
        tituloNoticias: "NEWS AND EMERGENCIES",
        tituloNoticiasAuto: "AUTOMOTIVE NEWS",
        verTodasNoticias: "See all",
        tituloEmergencia: "ROADSIDE EMERGENCY?",
        textoEmergencia: "We're here to help",
        btnLlamar: "Call Now",

        // CONTACTO
        contactoTitle: "We are here to help",
        contactoDescription:
            "Do you have questions or want more information about our vehicles and services?",

        direccionTitle: "Address",
        direccionDescription: "Centro Supérate David FEGRJ",

        telefono: "Phone",
        correo: "Email",

        // FOOTER
        conduce: "Drive informed, arrive safely",
        copy: "Copyright@SmartDriver",
        dias: "Monday to Friday"

    }
};


// ===============================
// FUNCIÓN PARA CAMBIAR IDIOMA
// ===============================

function cambiarIdioma(idioma) {

    const textos = traducciones[idioma];

    // Cambiar textos de elementos con ID
    Object.keys(textos).forEach(id => {

        const elemento = document.getElementById(id);

        if (elemento) {

            // Para inputs y placeholders
            if (
                elemento.tagName === "INPUT" ||
                elemento.tagName === "TEXTAREA"
            ) {
                elemento.placeholder = textos[id];
            }

            // Para botones y elementos normales
            else {
                elemento.textContent = textos[id];
            }
        }
    });

    // Guardar idioma seleccionado
    localStorage.setItem("idioma", idioma);

    // Cambiar atributo del HTML
    document.documentElement.lang = idioma;
}


// ===============================
// BOTÓN ESPAÑOL
// ===============================

if (btnES) {

    btnES.addEventListener("click", () => {

        cambiarIdioma("es");

    });

}


// ===============================
// BOTÓN INGLÉS
// ===============================

if (btnEN) {

    btnEN.addEventListener("click", () => {

        cambiarIdioma("en");

    });

}


// ===============================
// CARGAR IDIOMA GUARDADO
// ===============================

const idiomaGuardado = localStorage.getItem("idioma") || "es";

cambiarIdioma(idiomaGuardado);

//=================== INICIO ===================

document.addEventListener("DOMContentLoaded", () => {

    document.getElementById("idiomaBtnEs")
        .addEventListener("click", () => cambiarIdioma("es"));

    document.getElementById("idiomaBtnEN")
        .addEventListener("click", () => cambiarIdioma("en"));

    const idioma = localStorage.getItem("idioma") || "es";
    cambiarIdioma(idioma);

});

//=== barra de busqueda ===
const input = document.getElementById("busqueda");
const boton = document.getElementById("btnBuscar");

// Palabras clave permitidas → página a la que redirige
const rutasBusqueda = [
    { palabras: ["taller", "talleres", "mecanico", "mecánico", "reparacion", "reparación"], url: "talleres-recursos2.html" },
    { palabras: ["concesionario", "concesionarios", "marca", "marcas", "agencia"], url: "concesionarios-recursos.html" },
    { palabras: ["gasolinera", "gasolineras", "combustible", "gasolina"], url: "gasolineras-recursos2.html" },
    { palabras: ["carga", "cargador", "electrico", "eléctrico", "electricos", "eléctricos"], url: "centros-recursos2.html" },
    { palabras: ["llanta", "llantas", "repuesto", "repuestos", "neumatico", "neumático"], url: "Llantas y repuestos.html" }
];

function buscar(){
    const texto = input.value.trim().toLowerCase();

    if (texto === ""){
        input.focus();
        return;
    }

    const coincidencia = rutasBusqueda.find(ruta =>
        ruta.palabras.some(palabra => texto.includes(palabra))
    );

    if (coincidencia) {
        window.location.href = coincidencia.url;
    } else {
        input.classList.add("busqueda-sin-resultado");
        setTimeout(() => input.classList.remove("busqueda-sin-resultado"), 900);
    }
}

boton.addEventListener("click", buscar);

input.addEventListener("keypress", function(e){

    if(e.key === "Enter"){
        buscar();
    }

});