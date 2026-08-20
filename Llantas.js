// ===============================
// BOTONES DE IDIOMA
// ===============================

const btnES = document.getElementById("idiomaBtnEs");
const btnEN = document.getElementById("idiomaBtnEN");


// ===============================
// TRADUCCIONES
// ===============================

const traducciones = {

    // ===========================
    // ESPAÑOL
    // ===========================

    es: {

        // NAVBAR
        navInicio: "INICIO",
        navCatalogo: "CATÁLOGO",
        navRecursos: "RECURSOS",
        navContacto: "CONTACTO",

        // HERO
        titulo: "Llantas",
        volverTop: "Volver",
        intro:
            "Unas llantas en buen estado te dan seguridad, mejor rendimiento y economía de combustible.",

        // DATOS RÁPIDOS
        "frecuencia-revision": "¿Cada cuánto revisarlas?",
        "frecuencia-revision-description":
            "Revisa tus llantas al menos una vez al mes.",

        "presion-recomendada": "Presión recomendada",
        "presion-recomendada-description":
            "Verifica la presión en frío y ajusta según el manual de tu vehículo.",

        "vida-util-aproximada": "Vida útil aproximada",
        "vida-util-aproximada-description":
            "Entre 40,000 y 60,000 km según el uso y mantenimiento.",

        "impacto-bolsillo": "Impacto en tu bolsillo",
        "impacto-bolsillo-description":
            "Unas llantas en buen estado mejoran el rendimiento y duran más.",

        // QUÉ DEBES REVISAR
        "que-debes-revisar": "¿Qué debes revisar?",

        "presion-aire": "Presión de aire",
        "presion-aire-description":
            "Revisa la presión con las llantas frías.",

        "manometro-confiable":
            "Utiliza un manómetro confiable.",

        "presion-fabricante":
            "Sigue la presión indicada por el fabricante del vehículo.",

        "revision-periodica":
            "Revisa la presión periódicamente y antes de viajes largos.",

        "profundidad-dibujo":
            "Profundidad del dibujo",

        "profundidad-dibujo-description":
            "Comprueba la profundidad de la huella de la llanta.",

        "minimo-panama":
            "En Panamá, el mínimo establecido es de 1.6 mm para automóviles y camionetas.",

        "reemplazo-desgaste":
            "Si la llanta presenta desgaste excesivo, debe ser reemplazada.",

        "desgaste-irregular":
            "Desgaste irregular",

        "desgaste-irregular-description":
            "Observa si la banda de rodadura presenta un desgaste desigual.",

        "problemas-presion":
            "Puede estar relacionado con problemas de presión, alineación, balanceo o componentes de suspensión.",

        "identificar-causa":
            "Si notas un desgaste irregular, haz revisar el vehículo para identificar la causa.",

        "daños-visibles":
            "Daños visibles",

        "busca-daños":
            "Busca cortes, rajaduras, deformaciones o protuberancias.",

        "revisa-alambres":
            "Revisa que no haya alambres visibles ni desprendimientos del reencauche.",

        "evita-utilizar":
            "Si encuentras un daño importante, evita seguir utilizando la llanta y hazla revisar por un profesional.",

        // BUENAS PRÁCTICAS
        volverBottom: "Volver",

        "titulo-practicas":
            "Buenas Prácticas",

        rotacion: "Rotación",

        "rotacion-description":
            "Realiza la rotación de las llantas siguiendo las recomendaciones del fabricante del vehículo o de los neumáticos. Esto puede ayudar a favorecer un desgaste más uniforme.",

        "alineacion-balanceo":
            "Alineación y balanceo",

        "alineacion-balanceo-description":
            "Realiza la alineación y el balanceo según las recomendaciones del fabricante. Haz revisar el vehículo si notas vibraciones, desgaste irregular o desviación del volante.",

        "conduce-moderacion":
            "Conduce con moderación",

        "conduce-moderacion-description":
            "Evita aceleraciones y frenadas bruscas. Conduce de acuerdo con las condiciones de la vía y mantén una velocidad segura.",

        "evita-sobrecarga":
            "Evita sobrecarga",

        "evita-sobrecarga-description":
            "No excedas la capacidad de carga recomendada por el fabricante del vehículo. Una carga excesiva puede afectar la estabilidad y el comportamiento de las llantas.",

        "protege-llantas":
            "Protege tus llantas",

        "protege-llantas-description":
            "Cuando sea posible, estaciona en un lugar protegido del sol y evita exponer innecesariamente las llantas a condiciones que puedan acelerar su deterioro.",

        // SEÑALES DE ALERTA
        "senal-alerta":
            "Señales de Alerta",

        vibraciones:
            "Vibraciones al conducir",

        ruidos:
            "Ruidos anormales",

        "perdida-presion":
            "Pérdida frecuente de presión",

        cortes:
            "Cortes, rajaduras o deformaciones",

        // REGLAMENTO
        "reglamento-panama":
            "Reglamento en Panamá",

        "reglamento-panama-description":
            "El Reglamento de Tránsito de la República de Panamá establece condiciones de seguridad para los vehículos. Está prohibido utilizar neumáticos con menos de 1.6 mm de huella en automóviles y camionetas, y menos de 2.0 mm en autobuses y camiones. También se prohíben llantas que presenten alambres, globos, rajaduras o desprendimientos del reencauche.",

        reglamento:
            "Reglamento de la ATTT - Condiciones de seguridad de los vehículos",

        // BANNER FINAL
        "banner-texto":
            "Llantas en buen estado, viajes más seguros.",

        "banner-description":
            "Revisa, cuida y mantén tus llantas siempre.",

        // CONTACTO
        contactoTag: "CONTACTO",

        contactoTitle:
            "Estamos para ayudarte",

        contactoDescription:
            "¿Tienes preguntas o deseas más información sobre nuestros vehículos y servicios?",

        direccionTitle:
            "Dirección",

        direccionDescription:
            "Centro Supérate David FEGRJ",

        telefonoTitle:
            "Teléfono",

        correoTitle:
            "Correo",

        correoDescription:
            "Smart.Driver2027@outlook.com",

        // FOOTER
        footerDescription:
            "Conduce informado, llega seguro",

        horarioTitle:
            "Lunes a Viernes",

        copy:
            "Copyright@SmartDriver"
    },


    // ===========================
    // INGLÉS
    // ===========================

    en: {

        // NAVBAR
        navInicio: "HOME",
        navCatalogo: "CATALOG",
        navRecursos: "RESOURCES",
        navContacto: "CONTACT",

        // HERO
        titulo: "Tires",
        volverTop: "Back",

        intro:
            "Well-maintained tires provide safety, better performance, and improved fuel efficiency.",

        // QUICK FACTS
        "frecuencia-revision":
            "How often should you check them?",

        "frecuencia-revision-description":
            "Check your tires at least once a month.",

        "presion-recomendada":
            "Recommended Pressure",

        "presion-recomendada-description":
            "Check the pressure when the tires are cold and adjust it according to your vehicle's manual.",

        "vida-util-aproximada":
            "Approximate Lifespan",

        "vida-util-aproximada-description":
            "Between 40,000 and 60,000 km depending on use and maintenance.",

        "impacto-bolsillo":
            "Impact on Your Budget",

        "impacto-bolsillo-description":
            "Well-maintained tires improve performance and last longer.",

        // WHAT TO CHECK
        "que-debes-revisar":
            "What Should You Check?",

        "presion-aire":
            "Air Pressure",

        "presion-aire-description":
            "Check the pressure when the tires are cold.",

        "manometro-confiable":
            "Use a reliable pressure gauge.",

        "presion-fabricante":
            "Follow the pressure recommended by the vehicle manufacturer.",

        "revision-periodica":
            "Check the pressure regularly and before long trips.",

        "profundidad-dibujo":
            "Tread Depth",

        "profundidad-dibujo-description":
            "Check the depth of the tire tread.",

        "minimo-panama":
            "In Panama, the minimum established tread depth is 1.6 mm for cars and SUVs.",

        "reemplazo-desgaste":
            "If the tire shows excessive wear, it should be replaced.",

        "desgaste-irregular":
            "Uneven Wear",

        "desgaste-irregular-description":
            "Check whether the tire tread shows uneven wear.",

        "problemas-presion":
            "This may be related to pressure, alignment, balancing, or suspension problems.",

        "identificar-causa":
            "If you notice uneven wear, have the vehicle inspected to identify the cause.",

        "daños-visibles":
            "Visible Damage",

        "busca-daños":
            "Look for cuts, cracks, deformations, or bulges.",

        "revisa-alambres":
            "Check that there are no exposed wires or retread separation.",

        "evita-utilizar":
            "If you find significant damage, stop using the tire and have it inspected by a professional.",

        // GOOD PRACTICES
        volverBottom:
            "Back",

        "titulo-practicas":
            "Good Practices",

        rotacion:
            "Tire Rotation",

        "rotacion-description":
            "Rotate your tires according to the recommendations of the vehicle or tire manufacturer. This can help promote more even wear.",

        "alineacion-balanceo":
            "Alignment and Balancing",

        "alineacion-balanceo-description":
            "Have the alignment and balancing performed according to the manufacturer's recommendations. Have the vehicle inspected if you notice vibrations, uneven wear, or steering wheel deviation.",

        "conduce-moderacion":
            "Drive Responsibly",

        "conduce-moderacion-description":
            "Avoid sudden acceleration and braking. Drive according to road conditions and maintain a safe speed.",

        "evita-sobrecarga":
            "Avoid Overloading",

        "evita-sobrecarga-description":
            "Do not exceed the load capacity recommended by the vehicle manufacturer. Excessive weight can affect vehicle stability and tire performance.",

        "protege-llantas":
            "Protect Your Tires",

        "protege-llantas-description":
            "Whenever possible, park in a place protected from direct sunlight and avoid unnecessarily exposing your tires to conditions that may accelerate deterioration.",

        // WARNING SIGNS
        "senal-alerta":
            "Warning Signs",

        vibraciones:
            "Vibrations while driving",

        ruidos:
            "Unusual noises",

        "perdida-presion":
            "Frequent loss of pressure",

        cortes:
            "Cuts, cracks, or deformations",

        // REGULATIONS
        "reglamento-panama":
            "Regulations in Panama",

        "reglamento-panama-description":
            "The Traffic Regulations of the Republic of Panama establish safety requirements for vehicles. Using tires with less than 1.6 mm of tread on cars and SUVs, or less than 2.0 mm on buses and trucks, is prohibited. Tires with exposed wires, bulges, cracks, or retread separation are also prohibited.",

        reglamento:
            "ATTT Regulations - Vehicle Safety Conditions",

        // FINAL BANNER
        "banner-texto":
            "Well-maintained tires, safer trips.",

        "banner-description":
            "Check, care for, and maintain your tires regularly.",

        // CONTACT
        contactoTag:
            "CONTACT",

        contactoTitle:
            "We're Here to Help",

        contactoDescription:
            "Do you have questions or want more information about our vehicles and services?",

        direccionTitle:
            "Address",

        direccionDescription:
            "Supérate David FEGRJ Center",

        telefonoTitle:
            "Phone",

        correoTitle:
            "Email",

        correoDescription:
            "Smart.Driver2027@outlook.com",

        // FOOTER
        footerDescription:
            "Drive informed, arrive safely",

        horarioTitle:
            "Monday to Friday",

        copy:
            "Copyright@SmartDriver"
    }
};


// ===============================
// FUNCIÓN PARA CAMBIAR IDIOMA
// ===============================

function cambiarIdioma(idioma) {

    const textos = traducciones[idioma];

    if (!textos) return;

    Object.keys(textos).forEach(id => {

        const elemento = document.getElementById(id);

        if (!elemento) return;

        // =================================
        // ENLACES QUE TIENEN ICONOS
        // =================================

        if (id === "volverTop" || id === "volverBottom") {

            elemento.innerHTML =
                `<i class="fa-solid fa-arrow-left"></i> ${textos[id]}`;

        }

        else if (id === "reglamento") {

            elemento.innerHTML =
                `${textos[id]} <i class="fa-solid fa-arrow-up-right-from-square"></i>`;

        }

        // =================================
        // ELEMENTOS NORMALES
        // =================================

        else {

            elemento.textContent = textos[id];

        }

    });


    // ===============================
    // GUARDAR IDIOMA
    // ===============================

    localStorage.setItem("idioma", idioma);


    // ===============================
    // CAMBIAR LANG DEL HTML
    // ===============================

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

const idiomaGuardado =
    localStorage.getItem("idioma") || "es";

cambiarIdioma(idiomaGuardado);