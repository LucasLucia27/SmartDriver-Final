// =====================================================
// BOTONES DE IDIOMA
// =====================================================

const btnES = document.getElementById("idiomaBtnEs");
const btnEN = document.getElementById("idiomaBtnEN");


// =====================================================
// TRADUCCIONES
// =====================================================

const traducciones = {

    // =================================================
    // ESPAÑOL
    // =================================================

    es: {

        // NAVBAR
        navInicio: "INICIO",
        navCatalogo: "CATÁLOGO",
        navRecursos: "RECURSOS",
        navContacto: "CONTACTO",

        // HERO
        linkVolver: "Volver",
        titulo: "Aceite del Motor",

        intro:
            "El aceite lubrica las piezas internas del motor, reduce la fricción, ayuda a limpiar y mantiene una temperatura adecuada.",

        // ¿POR QUÉ ES IMPORTANTE?
        tituloImportancia: "¿Por qué es importante?",

        tituloFriccion: "Reduce la fricción",
        descripcionFriccion:
            "Protege las piezas del motor y evita el desgaste prematuro.",

        tituloLimpieza: "Limpia el motor",
        descripcionLimpieza:
            "Arrastra impurezas y evita la acumulación de residuos.",

        tituloVidaUtil: "Prolonga la vida del motor",
        descripcionVidaUtil:
            "Un buen aceite y un cambio a tiempo evitan daños costosos.",

        // QUÉ DEBES REVISAR
        tituloRevisar: "¿Qué debes revisar?",

        tituloNivel: "Nivel de aceite",
        descripcionNivel:
            "Verifica con el vehículo apagado y en una superficie plana.",
        descripcionVarilla:
            "Usa la varilla medidora: el nivel debe estar entre las marcas mínima y máxima.",

        tituloEstado: "Estado del aceite",
        descripcionEstado:
            "Verifica el nivel y el estado del aceite.",
        descripcionContaminacion:
            "Si presenta partículas, contaminación o una apariencia anormal, solicita una revisión.",
        descripcionCambio:
            "Sigue el intervalo de cambio indicado por el fabricante.",

        tituloFugas: "Fugas",
        descripcionFugas:
            "Revisa si hay manchas de aceite debajo del vehículo.",
        descripcionDaños:
            "Las fugas pueden causar daños graves en el motor.",

        tituloTipo: "Tipo de aceite",
        descripcionTipo:
            "Usa la viscosidad y especificación recomendada por el fabricante.",
        descripcionManual:
            "Consultar el manual del vehículo.",

        // CUÁNDO REVISAR
        tituloCuando: "¿Cuándo revisar tu vehículo?",

        tituloIntervalo: "¿Cada cuánto cambiarlo?",
        descripcionIntervalo:
            "No existe un intervalo universal. Depende del vehículo, del tipo de aceite y de las condiciones de uso.",

        descripcionManualMayus:
            "LO MÁS SEGURO ES SEGUIR LAS RECOMENDACIONES DEL MANUAL DEL FABRICANTE.",

        // ALERTAS
        tituloAlerta: "Señales de alerta",

        luzAceite: "Luz de aceite encendida en el tablero.",
        nivelAceite: "Nivel de aceite muy bajo.",
        ruidosAnormales: "Ruidos anormales del motor.",
        manchasFugas: "Manchas o fugas de aceite debajo del vehículo.",

        // CONSEJO
        tituloConsejo: "CONSEJO SMARTDRIVER",

        descripcionConsejo:
            "No esperes a que aparezca una falla para revisar el aceite. Una revisión periódica puede ayudar a detectar problemas antes de que se conviertan en reparaciones costosas.",

        // FUENTE OFICIAL
        fuenteOficial: "Fuente oficial",

        descripcionReglamento:
            "Reglamento de la ATTT - Condiciones de seguridad de los vehículos.",

        // BANNER FINAL
        tituloBanner:
            "Aceite en buen estado, motor protegido.",

        descripcionBanner:
            "Cuida tu vehículo, cuida tu seguridad.",

        // CONTACTO
        contactoTag: "CONTACTO",

        contactoTitle:
            "Estamos para ayudarte",

        contactoDescription:
            "¿Tienes preguntas o deseas más información sobre nuestros vehículos y servicios?",

        direccionTitle: "Dirección",

        direccionDescription:
            "Centro Supérate David FEGRJ",

        telefonoTitle: "Teléfono",

        correoTitle: "Correo",

        // FOOTER
        footerDescription:
            "Conduce informado, llega seguro",

        horarioTitle:
            "Lunes a Viernes",

        copy:
            "Copyright@SmartDriver"
    },


    // =================================================
    // INGLÉS
    // =================================================

    en: {

        // NAVBAR
        navInicio: "HOME",
        navCatalogo: "CATALOG",
        navRecursos: "RESOURCES",
        navContacto: "CONTACT",

        // HERO
        linkVolver: "Back",

        titulo: "Engine Oil",

        intro:
            "Engine oil lubricates the internal parts of the engine, reduces friction, helps clean the engine, and maintains a proper temperature.",

        // WHY IS IT IMPORTANT?
        tituloImportancia: "Why is it important?",

        tituloFriccion: "Reduces friction",
        descripcionFriccion:
            "Protects engine components and prevents premature wear.",

        tituloLimpieza: "Cleans the engine",
        descripcionLimpieza:
            "Removes impurities and prevents residue buildup.",

        tituloVidaUtil: "Extends engine life",
        descripcionVidaUtil:
            "Using the right oil and changing it on time helps prevent costly damage.",

        // WHAT SHOULD YOU CHECK?
        tituloRevisar: "What should you check?",

        tituloNivel: "Oil level",
        descripcionNivel:
            "Check the oil level with the vehicle turned off and parked on a flat surface.",

        descripcionVarilla:
            "Use the dipstick: the oil level should be between the minimum and maximum marks.",

        tituloEstado: "Oil condition",
        descripcionEstado:
            "Check the oil level and condition.",

        descripcionContaminacion:
            "If it contains particles, contamination, or has an unusual appearance, have it inspected.",

        descripcionCambio:
            "Follow the oil change interval recommended by the manufacturer.",

        tituloFugas: "Leaks",

        descripcionFugas:
            "Check for oil spots underneath the vehicle.",

        descripcionDaños:
            "Leaks can cause serious engine damage.",

        tituloTipo: "Oil type",

        descripcionTipo:
            "Use the viscosity and specification recommended by the manufacturer.",

        descripcionManual:
            "Check the vehicle owner's manual.",

        // WHEN TO CHECK
        tituloCuando:
            "When should you check your vehicle?",

        tituloIntervalo:
            "How often should you change it?",

        descripcionIntervalo:
            "There is no universal interval. It depends on the vehicle, the type of oil, and the operating conditions.",

        descripcionManualMayus:
            "THE SAFEST OPTION IS TO FOLLOW THE MANUFACTURER'S RECOMMENDATIONS IN THE OWNER'S MANUAL.",

        // ALERTS
        tituloAlerta:
            "Warning signs",

        luzAceite:
            "Oil warning light is on the dashboard.",

        nivelAceite:
            "Very low oil level.",

        ruidosAnormales:
            "Unusual engine noises.",

        manchasFugas:
            "Oil spots or leaks underneath the vehicle.",

        // SMARTDRIVER TIP
        tituloConsejo:
            "SMARTDRIVER TIP",

        descripcionConsejo:
            "Do not wait for a problem to appear before checking the oil. Regular inspections can help detect problems before they become costly repairs.",

        // OFFICIAL SOURCE
        fuenteOficial:
            "Official source",

        descripcionReglamento:
            "ATTT Regulations - Vehicle safety conditions.",

        // FINAL BANNER
        tituloBanner:
            "Good oil condition, protected engine.",

        descripcionBanner:
            "Take care of your vehicle, take care of your safety.",

        // CONTACT
        contactoTag:
            "CONTACT",

        contactoTitle:
            "We are here to help",

        contactoDescription:
            "Do you have questions or want more information about our vehicles and services?",

        direccionTitle:
            "Address",

        direccionDescription:
            "Centro Supérate David FEGRJ",

        telefonoTitle:
            "Phone",

        correoTitle:
            "Email",

        // FOOTER
        footerDescription:
            "Drive informed, arrive safely",

        horarioTitle:
            "Monday to Friday",

        copy:
            "Copyright@SmartDriver"
    }
};


// =====================================================
// CAMBIAR IDIOMA
// =====================================================

function cambiarIdioma(idioma) {

    const textos = traducciones[idioma];

    if (!textos) return;


    Object.keys(textos).forEach(id => {

        const elemento = document.getElementById(id);

        if (elemento) {

            elemento.textContent = textos[id];

        }

    });


    // =============================================
    // GUARDAR IDIOMA
    // =============================================

    localStorage.setItem("idioma", idioma);


    // =============================================
    // CAMBIAR LANG DEL HTML
    // =============================================

    document.documentElement.lang = idioma;

}


// =====================================================
// BOTÓN ESPAÑOL
// =====================================================

if (btnES) {

    btnES.addEventListener("click", function () {

        cambiarIdioma("es");

    });

}


// =====================================================
// BOTÓN INGLÉS
// =====================================================

if (btnEN) {

    btnEN.addEventListener("click", function () {

        cambiarIdioma("en");

    });

}


// =====================================================
// CARGAR IDIOMA GUARDADO
// =====================================================

const idiomaGuardado =
    localStorage.getItem("idioma") || "es";

cambiarIdioma(idiomaGuardado);