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
        volverLink: "Volver",
        tituloPrincipal: "Frenos",
        introTexto:
            "El sistema de frenos permite reducir la velocidad y detener el vehículo de forma segura. Mantenerlo en buenas condiciones es fundamental para la seguridad del conductor, pasajeros y demás usuarios de la vía.",

        // QUÉ DEBES REVISAR
        tituloRevisar: "¿Qué debes revisar?",

        tituloPastillas: "Pastillas de freno",
        liPastillas:
            "Revisa periódicamente el desgaste de las pastillas.",
        liPastillas2:
            "Si están demasiado desgastadas, deben reemplazarse.",
        liPastillas3:
            "Un chirrido o ruido persistente puede ser una señal de desgaste o de otro problema que requiere revisión.",

        tituloDiscos: "Discos de freno",
        liDiscos:
            "Los discos deben mantenerse en buenas condiciones y sin daños visibles.",
        liVibraciones:
            "Vibraciones al frenar pueden indicar un problema en el sistema de frenos y requieren revisión.",
        liDaños:
            "Si presentan desgaste, deformación o daños, deben ser evaluados por un profesional.",

        tituloLiquido: "Líquido de frenos",
        liLiquido:
            "Comprueba que el nivel del líquido esté entre las marcas MIN y MAX del depósito.",
        liLiquido2:
            "Si el nivel baja repetidamente, haz revisar el sistema para determinar la causa.",
        liLiquido3:
            "Utiliza únicamente el tipo de líquido especificado por el fabricante del vehículo.",

        tituloFuncionamiento: "Funcionamiento",
        liFuncionamiento1:
            "El pedal no debería sentirse excesivamente blando ni hundirse de forma anormal.",
        liFuncionamiento2:
            "Al frenar, el vehículo no debería desviarse hacia un lado.",
        liFuncionamiento3:
            "Presta atención a ruidos, vibraciones o cambios en la respuesta del pedal.",

        // SEÑALES DE ALERTA
        tituloAlerta: "Señales de alerta",

        liAlerta1:
            "El pedal se siente demasiado blando o esponjoso.",
        liAlerta2:
            "El vehículo tarda más de lo habitual en detenerse.",
        liAlerta3:
            "Se escuchan chirridos o ruidos persistentes.",
        liAlerta4:
            "Se enciende la luz de advertencia del sistema de frenos.",

        // CONSEJO
        consejoSmartdriver: "CONSEJO SMARTDRIVER",

        tituloConsejo:
            "No ignores las señales de desgaste",

        descripcionConsejo:
            "Si notas cambios en la forma en que frena tu vehículo, hazlo revisar por un profesional antes de continuar conduciendo normalmente.",

        // REGLAMENTO
        reglamentoTitle:
            "Frenos y revisado vehicular en Panamá",

        reglamentoDescription:
            "En Panamá, el sistema de frenos forma parte de las condiciones de seguridad que se verifican durante el revisado vehicular. Los talleres autorizados deben comprobar que el sistema de frenos se encuentre en óptimo estado antes de emitir el certificado correspondiente.",

        atttNombre: "ATTT",

        atttDescripcion:
            "Autoridad de Tránsito y Transporte Terrestre",

        // BANNER FINAL
        tituloBanner:
            "Frenos en buen estado, viajes seguros",

        descripcionBanner:
            "Revisa tus frenos periódicamente y conduce con tranquilidad.",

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
        volverLink: "Back",
        tituloPrincipal: "Brakes",

        introTexto:
            "The braking system allows the vehicle to slow down and stop safely. Keeping it in good condition is essential for the safety of the driver, passengers, and other road users.",

        // WHAT SHOULD YOU CHECK?
        tituloRevisar:
            "What should you check?",

        tituloPastillas:
            "Brake Pads",

        liPastillas:
            "Regularly check the wear of the brake pads.",

        liPastillas2:
            "If they are excessively worn, they should be replaced.",

        liPastillas3:
            "A squeaking or persistent noise may be a sign of wear or another problem that requires inspection.",

        tituloDiscos:
            "Brake Discs",

        liDiscos:
            "The discs should be kept in good condition and free from visible damage.",

        liVibraciones:
            "Vibrations when braking may indicate a problem with the braking system and require inspection.",

        liDaños:
            "If they show wear, deformation, or damage, they should be evaluated by a professional.",

        tituloLiquido:
            "Brake Fluid",

        liLiquido:
            "Check that the fluid level is between the MIN and MAX marks on the reservoir.",

        liLiquido2:
            "If the level repeatedly drops, have the system inspected to determine the cause.",

        liLiquido3:
            "Only use the type of brake fluid specified by the vehicle manufacturer.",

        tituloFuncionamiento:
            "Operation",

        liFuncionamiento1:
            "The brake pedal should not feel excessively soft or sink abnormally.",

        liFuncionamiento2:
            "When braking, the vehicle should not pull to one side.",

        liFuncionamiento3:
            "Pay attention to noises, vibrations, or changes in the pedal response.",

        // WARNING SIGNS
        tituloAlerta:
            "Warning Signs",

        liAlerta1:
            "The brake pedal feels too soft or spongy.",

        liAlerta2:
            "The vehicle takes longer than usual to stop.",

        liAlerta3:
            "Squeaking or persistent noises can be heard.",

        liAlerta4:
            "The brake system warning light turns on.",

        // SMARTDRIVER TIP
        consejoSmartdriver:
            "SMARTDRIVER TIP",

        tituloConsejo:
            "Do not ignore signs of wear",

        descripcionConsejo:
            "If you notice changes in the way your vehicle brakes, have it inspected by a professional before continuing to drive normally.",

        // REGULATIONS
        reglamentoTitle:
            "Brakes and Vehicle Inspection in Panama",

        reglamentoDescription:
            "In Panama, the braking system is part of the safety conditions checked during the vehicle inspection. Authorized workshops must verify that the braking system is in optimal condition before issuing the corresponding certificate.",

        atttNombre:
            "ATTT",

        atttDescripcion:
            "Land Transit and Transportation Authority",

        // FINAL BANNER
        tituloBanner:
            "Brakes in good condition, safer journeys",

        descripcionBanner:
            "Check your brakes regularly and drive with confidence.",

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
// FUNCIÓN PARA CAMBIAR IDIOMA
// =====================================================

function cambiarIdioma(idioma) {

    const textos = traducciones[idioma];

    if (!textos) {
        console.error("Idioma no encontrado:", idioma);
        return;
    }

    Object.keys(textos).forEach(id => {

        const elemento = document.getElementById(id);

        if (elemento) {

            elemento.textContent = textos[id];

        }

    });


    // =================================================
    // GUARDAR IDIOMA
    // =================================================

    localStorage.setItem("idioma", idioma);

    // Cambiar idioma del documento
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