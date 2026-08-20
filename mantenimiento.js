// ===============================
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
    heroTitle: "Mantenimiento del vehículo",
    heroDescription:
      "Cuida tu carro, evita problemas y conduce con mayor seguridad.",

    // TARJETAS
    tarjeta1Title: "Mantenimiento Básico",
    tarjeta1Description:
      "Aprende qué revisar periódicamente para mantener tu vehículo en buenas condiciones.",
    tarjeta1Link: "Ver más",

    tarjeta2Title: "Llantas",
    tarjeta2Description:
      "Revisa la presión, el desgaste y el estado general de tus llantas para conducir con seguridad.",
    tarjeta2Link: "Ver más",

    tarjeta3Title: "Aceite",
    tarjeta3Description:
      "Conoce cuándo revisar y cambiar el aceite para proteger el motor de tu vehículo.",
    tarjeta3Link: "Ver más",

    tarjeta4Title: "Frenos",
    tarjeta4Description:
      "Aprende a identificar señales de desgaste y problemas en el sistema de frenos.",
    tarjeta4Link: "Ver más",

    tarjeta5Title: "Batería",
    tarjeta5Description:
      "Conoce los cuidados básicos para mantener la batería funcionando correctamente.",
    tarjeta5Link: "Ver más",

    tarjeta6Title: "Motor",
    tarjeta6Description:
      "Descubre las revisiones necesarias para conservar el motor en buen estado.",
    tarjeta6Link: "Ver más",

    // REVISIÓN
    tituloSeccion: "¿Qué deseas revisar?",

    fila1Title: "Antes de Conducir",
    fila1Description: "Luces, llantas y niveles visibles.",

    fila2Title: "Periódicamente",
    fila2Description: "Aceites, frenos, batería y filtros.",

    fila3Title: "Según kilometraje",
    fila3Description: "Mantenimiento indicado por el fabricante.",

    fila4Title: "Anualmente",
    fila4Description: "Revisado general y comprobación general.",

    // PANEL ATTT
    atttTitle: "Revisado Vehicular en Panamá",
    atttDescription:
      "El revisado vehicular es una inspección anual relacionada con las condiciones de seguridad del vehículo. La ATTT indica que debe realizarse en talleres autorizados y que se verifican elementos como luces, dirección, suspensión, frenos, neumáticos, retrovisores y otros componentes.",
    consultar: "Consultar información oficial de la ATTT",

    // IMPORTANTE
    importanteTitle: "Importante:",
    importanteDescription:
      "Los intervalos de cambio de aceite, filtros, bujías y otros componentes pueden variar según la marca, modelo, motor y condiciones de uso. Consulta siempre el manual del propietario.",

    panelWebDescription:
      "La ATTT cuenta con un servicio en línea para consultar información relacionada con los revisados vehiculares.",
    sitioOficial: "Ir al sitio oficial",

    // APRENDER MÁS
    aprendeTitle: "¿Quieres aprender más?",

    guiaMantenimientoTitle: "Guía de Mantenimiento",
    guiaMantenimientoDescription:
      "Consejos y explicaciones detalladas para mantener tu vehículo en buen estado y prolongar su vida útil.",
    leerGuia: "Leer guía",

    consejosPrincipiantesTitle: "Consejos para principiantes",
    consejosPrincipiantesDescription:
      "Aprende lo básico sobre el cuidado de tu carro de forma fácil, rápida y con recomendaciones prácticas.",
    aprenderMas: "Aprender más",

    informacionRevisadoTitle: "Información del revisado en Panamá",
    informacionRevisadoDescription:
      "Requisitos, costos y todo lo que necesitas saber sobre el proceso oficial de revisión vehicular en Panamá.",
    consultarInformacion: "Consultar información",

    // CONTACTO
    contactoTag: "CONTACTO",
    contactoTitle: "Estamos para ayudarte",
    contactoDescription:
      "¿Tienes preguntas o deseas más información sobre nuestros vehículos y servicios?",

    direccionTitle: "Dirección",
    direccionDescription: "Centro Supérate David FEGRJ",

    telefonoTitle: "Teléfono",

    correoTitle: "Correo",
    correoDescription: "Smart.Driver2027@outlook.com",

    // FOOTER
    footerDescription: "Conduce informado, llega seguro",
    horarioTitle: "Lunes a Viernes",
    copy: "Copyright@SmartDriver"
  },

  en: {
    // NAVBAR
    navInicio: "HOME",
    navCatalogo: "CATALOG",
    navRecursos: "RESOURCES",
    navContacto: "CONTACT",

    // HERO
    heroTitle: "Vehicle Maintenance",
    heroDescription:
      "Take care of your car, prevent problems, and drive more safely.",

    // CARDS
    tarjeta1Title: "Basic Maintenance",
    tarjeta1Description:
      "Learn what to check regularly to keep your vehicle in good condition.",
    tarjeta1Link: "See More",

    tarjeta2Title: "Tires",
    tarjeta2Description:
      "Check tire pressure, wear, and overall condition to drive safely.",
    tarjeta2Link: "See More",

    tarjeta3Title: "Engine Oil",
    tarjeta3Description:
      "Learn when to check and change your oil to protect your vehicle's engine.",
    tarjeta3Link: "See More",

    tarjeta4Title: "Brakes",
    tarjeta4Description:
      "Learn how to identify signs of wear and brake system problems.",
    tarjeta4Link: "See More",

    tarjeta5Title: "Battery",
    tarjeta5Description:
      "Learn the basic care needed to keep your battery working properly.",
    tarjeta5Link: "See More",

    tarjeta6Title: "Engine",
    tarjeta6Description:
      "Discover the inspections needed to keep your engine in good condition.",
    tarjeta6Link: "See More",

    // INSPECTION
    tituloSeccion: "What would you like to inspect?",

    fila1Title: "Before Driving",
    fila1Description: "Lights, tires, and visible fluid levels.",

    fila2Title: "Regularly",
    fila2Description: "Oil, brakes, battery, and filters.",

    fila3Title: "By Mileage",
    fila3Description: "Maintenance recommended by the manufacturer.",

    fila4Title: "Annually",
    fila4Description: "General vehicle inspection and safety check.",

    // ATTT
    atttTitle: "Vehicle Inspection in Panama",
    atttDescription:
      "Vehicle inspection is an annual safety inspection. The ATTT requires it to be performed at authorized workshops, where lights, steering, suspension, brakes, tires, mirrors, and other safety components are checked.",
    consultar: "View Official ATTT Information",

    // IMPORTANT
    importanteTitle: "Important:",
    importanteDescription:
      "Oil, filter, spark plug, and other replacement intervals may vary depending on the vehicle's brand, model, engine, and driving conditions. Always consult your owner's manual.",

    panelWebDescription:
      "The ATTT provides an online service to consult information related to vehicle inspections.",
    sitioOficial: "Visit Official Website",

    // LEARN MORE
    aprendeTitle: "Want to Learn More?",

    guiaMantenimientoTitle: "Maintenance Guide",
    guiaMantenimientoDescription:
      "Detailed tips and explanations to keep your vehicle in good condition and extend its lifespan.",
    leerGuia: "Read Guide",

    consejosPrincipiantesTitle: "Tips for Beginners",
    consejosPrincipiantesDescription:
      "Learn the basics of car maintenance in an easy, quick, and practical way.",
    aprenderMas: "Learn More",

    informacionRevisadoTitle: "Vehicle Inspection Information in Panama",
    informacionRevisadoDescription:
      "Requirements, costs, and everything you need to know about the official vehicle inspection process in Panama.",
    consultarInformacion: "View Information",

    // CONTACT
    contactoTag: "CONTACT",
    contactoTitle: "We're Here to Help",
    contactoDescription:
      "Do you have questions or want more information about our vehicles and services?",

    direccionTitle: "Address",
    direccionDescription: "Supérate David FEGRJ Center",

    telefonoTitle: "Phone",

    correoTitle: "Email",
    correoDescription: "Smart.Driver2027@outlook.com",

    // FOOTER
    footerDescription: "Drive informed, arrive safely",
    horarioTitle: "Monday to Friday",
    copy: "Copyright@SmartDriver"
  }
};

// ===============================
// FUNCIÓN PARA CAMBIAR IDIOMA
// ===============================

function cambiarIdioma(idioma) {
  const textos = traducciones[idioma];

  Object.keys(textos).forEach((id) => {
    const elemento = document.getElementById(id);

    if (elemento) {
      if (
        elemento.tagName === "INPUT" ||
        elemento.tagName === "TEXTAREA"
      ) {
        elemento.placeholder = textos[id];
      } else {
        elemento.textContent = textos[id];
      }
    }
  });

  // Guardar idioma seleccionado
  localStorage.setItem("idioma", idioma);

  // Cambiar atributo lang del HTML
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