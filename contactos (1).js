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

        "titulo-contacto": "CONTACTO",
        "subtitulo-contacto": "Estamos para ayudarte",
        "descripcion-contacto": "¿Tienes dudas o deseas comunicarte con nosotros?",

        "horario-contacto": "Lunes a Viernes<br>8:00 am - 6:00 pm",
        "descripcion-correo": "Respondemos en menos de 24 horas",

        "titulo-correo": "Correo Electrónico",

        "titulo-oficina": "Oficina Principal",
        "nombre-oficina": "Centro Supérate David FEGRJ",
        "ubicacion-oficina": "Paseo del Estudiante",

        "titulo-formulario": "ENVÍANOS UN MENSAJE",

        "nombrecompleto": "Nombre Completo",
        "correo-electronico": "Correo Electrónico",
        "asunto-label": "Asunto",
        "telefono-label": "Teléfono (opcional)",

        "asunto-opcion-vacio": "Selecciona un asunto",
        "asunto-opcion-ventas": "Ventas",
        "asunto-opcion-soporte": "Soporte",
        "asunto-opcion-otro": "Otro",

        "titulo-redes-sociales": "SÍGUENOS EN NUESTRAS REDES",

        "titulo-mensaje": "Mensaje",

        "nota-privacidad": '<i class="fa-solid fa-lock"></i> Tu información es confidencial y solo será utilizada para ayudarte.',

        "titulo-ubicacion": "NUESTRA UBICACIÓN",

        "titulo-faq": "PREGUNTAS FRECUENTES",

        "faq-pregunta-1": "¿Cómo puedo encontrar talleres cerca de mí?",
        "faq-respuesta-1": "Utiliza nuestra sección de Servicios para encontrar talleres cercanos a tu ubicación.",

        "faq-pregunta-2": "¿Cómo puedo comunicarme con atención al cliente?",
        "faq-respuesta-2": "Puedes contactarnos por teléfono, correo electrónico, WhatsApp o mediante el formulario de contacto de nuestra página web.",

        "faq-pregunta-3": "¿Cómo puedo reparar una llanta?",
        "faq-respuesta-3": "Puedes buscar en algunos de nuestros servicios de información.",

        "titulo-ayuda-inmediata": "¿Necesitas ayuda inmediata?",
        "descripcion-ayuda-inmediata": "Nuestro equipo está listo para ayudarte a resolver tus consultas.",

        "btn-chat": '<i class="fa-regular fa-comment-dots"></i> Iniciar chat en vivo'
    },

    en: {

        navInicio: "HOME",
        navCatalogo: "CATALOG",
        navRecursos: "RESOURCES",
        navContacto: "CONTACT",

        "titulo-contacto": "CONTACT",
        "subtitulo-contacto": "We're Here to Help",
        "descripcion-contacto": "Do you have questions or would you like to get in touch with us?",

        "horario-contacto": "Monday to Friday<br>8:00 AM - 6:00 PM",
        "descripcion-correo": "We respond within 24 hours",

        "titulo-correo": "Email",

        "titulo-oficina": "Main Office",
        "nombre-oficina": "Supérate David FEGRJ Center",
        "ubicacion-oficina": "Student's Avenue",

        "titulo-formulario": "SEND US A MESSAGE",

        "nombrecompleto": "Full Name",
        "correo-electronico": "Email Address",
        "asunto-label": "Subject",
        "telefono-label": "Phone (Optional)",

        "asunto-opcion-vacio": "Select a subject",
        "asunto-opcion-ventas": "Sales",
        "asunto-opcion-soporte": "Support",
        "asunto-opcion-otro": "Other",

        "titulo-redes-sociales": "FOLLOW US ON SOCIAL MEDIA",

        "titulo-mensaje": "Message",

        "nota-privacidad": '<i class="fa-solid fa-lock"></i> Your information is confidential and will only be used to assist you.',

        "titulo-ubicacion": "OUR LOCATION",

        "titulo-faq": "FREQUENTLY ASKED QUESTIONS",

        "faq-pregunta-1": "How can I find workshops near me?",
        "faq-respuesta-1": "Use our Services section to find workshops near your location.",

        "faq-pregunta-2": "How can I contact customer support?",
        "faq-respuesta-2": "You can contact us by phone, email, WhatsApp, or through the contact form on our website.",

        "faq-pregunta-3": "How can I repair a tire?",
        "faq-respuesta-3": "You can search for information through our available services.",

        "titulo-ayuda-inmediata": "Need Immediate Help?",
        "descripcion-ayuda-inmediata": "Our team is ready to help answer your questions.",

        "btn-chat": '<i class="fa-regular fa-comment-dots"></i> Start Live Chat'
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

    // Placeholders
    document.getElementById("nombre").placeholder =
        idioma === "es"
            ? "Escribe tu nombre completo"
            : "Enter your full name";

    document.getElementById("correo").placeholder =
        idioma === "es"
            ? "Escribe tu correo electrónico"
            : "Enter your email address";

    document.getElementById("telefono").placeholder =
        idioma === "es"
            ? "Tu número de teléfono"
            : "Your phone number";

    document.getElementById("mensaje").placeholder =
        idioma === "es"
            ? "Escribe tu mensaje aquí..."
            : "Write your message here...";

    // Botón Enviar
    document.querySelector(".btn-enviar").innerHTML =
        idioma === "es"
            ? '<i class="fa-regular fa-paper-plane"></i> Enviar mensaje'
            : '<i class="fa-regular fa-paper-plane"></i> Send Message';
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


/*==============================================
FAQ TOGGLE
================================*/

document.querySelectorAll('.faq-pregunta').forEach(boton => {
      boton.addEventListener('click', () => {
        const item = boton.closest('.faq-item');
        const icono = boton.querySelector('.faq-toggle i');

        item.classList.toggle('activo');

        if (item.classList.contains('activo')) {
          icono.classList.remove('fa-plus');
          icono.classList.add('fa-minus');
        } else {
          icono.classList.remove('fa-minus');
          icono.classList.add('fa-plus');
        }
      });
    });


/*==============================================
FORMULARIO DE CONTACTO
================================*/

// ===============================
// CONFIGURACIÓN DE EMAILJS
// ===============================
// Reemplaza estos 3 valores con los datos de tu cuenta EmailJS
// (Dashboard > Email Services / Email Templates / Account > API Keys)
const EMAILJS_SERVICE_ID  = "TU_SERVICE_ID";
const EMAILJS_TEMPLATE_ID = "TU_TEMPLATE_ID";
const EMAILJS_PUBLIC_KEY  = "TU_PUBLIC_KEY";

// Inicializa EmailJS (el SDK debe estar cargado antes en el HTML)
emailjs.init({ publicKey: EMAILJS_PUBLIC_KEY });

const formContacto = document.getElementById("form-contacto");

if (formContacto) {

    formContacto.addEventListener("submit", async (e) => {

        e.preventDefault();

        const idiomaActual = localStorage.getItem("idioma") || "es";

        const nombre = document.getElementById("nombre").value.trim();
        const correo = document.getElementById("correo").value.trim();
        const asunto = document.getElementById("asunto").value;
        const telefono = document.getElementById("telefono").value.trim();
        const mensaje = document.getElementById("mensaje").value.trim();

        const emailValido = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(correo);

        // Validación de campos obligatorios
        if (!nombre || !correo || !mensaje) {

            alert(
                idiomaActual === "es"
                    ? "Por favor completa los campos obligatorios: nombre, correo y mensaje."
                    : "Please fill in the required fields: name, email and message."
            );

            return;

        }

        if (!emailValido) {

            alert(
                idiomaActual === "es"
                    ? "Por favor ingresa un correo electrónico válido."
                    : "Please enter a valid email address."
            );

            return;

        }

        const btnEnviar = document.querySelector(".btn-enviar");
        const contenidoOriginal = btnEnviar.innerHTML;

        btnEnviar.disabled = true;
        btnEnviar.innerHTML = idiomaActual === "es" ? "Enviando..." : "Sending...";

        try {

            // Estos nombres (from_name, reply_to, subject, etc.) deben coincidir
            // con las variables {{...}} que definiste en tu plantilla de EmailJS.
            await emailjs.send(EMAILJS_SERVICE_ID, EMAILJS_TEMPLATE_ID, {
                from_name: nombre,
                reply_to: correo,
                subject: asunto || "No especificado",
                telefono: telefono || "No proporcionado",
                message: mensaje
            });

            alert(
                idiomaActual === "es"
                    ? "¡Gracias! Tu mensaje se ha enviado correctamente. Te responderemos muy pronto."
                    : "Thank you! Your message has been sent successfully. We'll get back to you soon."
            );

            formContacto.reset();

        } catch (error) {

            console.error("Error al enviar el formulario:", error);

            alert(
                idiomaActual === "es"
                    ? "Ocurrió un error al enviar tu mensaje. Intenta de nuevo o escríbenos directamente a Smart.Driver@outlook.com."
                    : "An error occurred while sending your message. Please try again or email us directly at Smart.Driver@outlook.com."
            );

        } finally {

            btnEnviar.disabled = false;
            btnEnviar.innerHTML = contenidoOriginal;

        }

    });

}