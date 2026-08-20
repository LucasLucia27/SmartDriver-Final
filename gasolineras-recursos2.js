// Esperar a que cargue todo el HTML
document.addEventListener("DOMContentLoaded", () => {

    // ==========================
    // CREAR MAPA
    // ==========================
    const map = L.map("map").setView([8.4273, -82.4308], 13);

    L.tileLayer(
        "https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png",
        {
            attribution: "© OpenStreetMap"
        }
    ).addTo(map);

    // ==========================
    // GASOLINERAS
    // (deben coincidir EXACTO con el data-nombre de las tarjetas en el HTML)
    // Coordenadas verificadas contra Google Places (David, Chiriquí, Panamá)
    // ==========================

    const gasolineras = [

        {
            nombre: "Estación Terpel | Dos Pinos",
            tipo: ["Gasolina 95", "Gasolina 91", "Diesel"],
            lat: 8.416416,
            lng: -82.417040,
            horario: "24 horas"
        },

        {
            nombre: "Delta | Valbuena",
            tipo: ["Gasolina 95", "Gasolina 91", "Diesel"],
            lat: 8.436108,
            lng: -82.412595,
            horario: "24 horas"
        },

        {
            nombre: "EDS | PUMA David Centra",
            tipo: ["Gasolina 95", "Gasolina 91", "Diesel"],
            lat: 8.428520,
            lng: -82.427861,
            horario: "24 horas"
        },

        {
            nombre: "Delta - Vía Boquete",
            tipo: ["Gasolina 95", "Gasolina 91", "Diesel"],
            lat: 8.449299,
            lng: -82.421416,
            horario: "24 horas"
        },

        {
            nombre: "Estación Terpel | San Cristobal",
            tipo: ["Gasolina 91", "Diesel", "Gasolina 95"],
            lat: 8.415540,
            lng: -82.442805,
            horario: "24 horas"
        },

        {
            nombre: "Estación Terpel | Dafrón",
            tipo: ["Gasolina 95", "Diesel"],
            lat: 8.438123,
            lng: -82.421738,
            horario: "24 horas"
        },

        {
            nombre: "Servicios Valmar Puma, La Lealtad",
            tipo: ["Gasolina 95", "Gasolina 91", "Diesel"],
            lat: 8.412879,
            lng: -82.431306,
            horario: "24 horas"
        }

    ];

    let marcadores = [];
    let marcadoresPorNombre = {};

    // ==========================
    // MOSTRAR GASOLINERAS
    // ==========================

    function mostrarGasolineras(filtro = null) {

        marcadores.forEach(m => map.removeLayer(m));

        marcadores = [];
        marcadoresPorNombre = {};

        gasolineras.forEach(g => {

            if (filtro === null || g.tipo.includes(filtro)) {

                const marker = L.marker([g.lat, g.lng])
                    .addTo(map)
                    .bindPopup(
                        "<b>" +
                        g.nombre +
                        "</b><br><br>" +
                        "<b>Combustibles disponibles:</b><br>" +
                        g.tipo.join("<br>") +
                        "<br><br>" +
                        "<b>Horario:</b><br>" +
                        g.horario
                    );

                marcadores.push(marker);
                marcadoresPorNombre[g.nombre] = marker;

            }

        });

    }

    mostrarGasolineras();

    // ==========================
    // FILTROS DE TIPO DE GASOLINA
    // ==========================

    const filtros = document.querySelectorAll(".filtros input");

    filtros.forEach(filtro => {

        filtro.addEventListener("change", () => {

            // Solo permitir un filtro activo

            filtros.forEach(f => {

                if (f !== filtro) {

                    f.checked = false;

                }

            });

            if (!filtro.checked) {

                mostrarGasolineras();

                return;

            }

            const texto = filtro.value;

            mostrarGasolineras(texto);

        });

    });

    // Quita todos los filtros activos (usado antes de buscar por dirección,
    // para que la gasolinera más cercana se calcule sobre todas)
    function mostrarTodasLasGasolineras() {

        filtros.forEach(f => f.checked = false);
        ratingChecksGas.forEach(c => c.checked = false);

        mostrarGasolineras();
        filtrarGasolinerasPorEstrella();

    }

    // ==========================
    // MI UBICACIÓN
    // También resalta la gasolinera más cercana
    // ==========================

    document.getElementById("miUbicacion").addEventListener("click", () => {

        if (!navigator.geolocation) {

            alert("Tu navegador no soporta geolocalización.");

            return;

        }

        navigator.geolocation.getCurrentPosition(

            function (pos) {

                const lat = pos.coords.latitude;
                const lng = pos.coords.longitude;

                resaltarMasCercana(lat, lng, "Mi ubicación");

            },

            function (error) {

                alert("No fue posible obtener tu ubicación.");

                console.error(error);

            },

            {
                enableHighAccuracy: true,
                timeout: 10000
            }

        );

    });


    // ==========================
    // BUSCADOR CON AUTOCOMPLETADO
    // ==========================

    const inputBuscarGas = document.getElementById("busqueda");
    const listaSugerenciasGas = document.getElementById("sugerencias");
    const btnBuscarGas = document.getElementById("btnBuscar");
    const tarjetasGas = Array.from(document.querySelectorAll(".card-gasolinera"));
    const cajaResultadoGas = document.getElementById("resultadoBusqueda");

    let marcadorBusquedaGas = null; // pin de la dirección buscada / mi ubicación

    function obtenerCoincidenciasGas(texto) {

        const busqueda = texto.toLowerCase().trim();

        if (!busqueda) {
            return [];
        }

        return tarjetasGas
            .map(card => card.dataset.nombre)
            .filter(nombre => nombre.toLowerCase().includes(busqueda));

    }

    function mostrarSugerenciasGas(nombres) {

        listaSugerenciasGas.innerHTML = "";

        if (nombres.length === 0) {
            listaSugerenciasGas.style.display = "none";
            return;
        }

        nombres.forEach(nombre => {

            const li = document.createElement("li");
            li.textContent = nombre;

            li.addEventListener("click", () => {
                inputBuscarGas.value = nombre;
                ocultarSugerenciasGas();
                irATarjetaGas(nombre);
            });

            listaSugerenciasGas.appendChild(li);

        });

        listaSugerenciasGas.style.display = "block";

    }

    function ocultarSugerenciasGas() {
        listaSugerenciasGas.style.display = "none";
        listaSugerenciasGas.innerHTML = "";
    }

    function irATarjetaGas(texto) {

        const busqueda = texto.toLowerCase().trim();

        if (!busqueda) {
            return false;
        }

        tarjetasGas.forEach(c => c.classList.remove("resaltado"));

        const objetivo =
            tarjetasGas.find(c => c.dataset.nombre.toLowerCase() === busqueda) ||
            tarjetasGas.find(c => c.dataset.nombre.toLowerCase().includes(busqueda));

        if (objetivo) {

            objetivo.style.display = "flex";

            objetivo.scrollIntoView({
                behavior: "smooth",
                block: "center"
            });

            objetivo.classList.add("resaltado");

            setTimeout(() => {
                objetivo.classList.remove("resaltado");
            }, 2500);

            const marker = marcadoresPorNombre[objetivo.dataset.nombre];

            if (marker) {
                map.setView(marker.getLatLng(), 16);
                marker.openPopup();
            }

            inputBuscarGas.value = objetivo.dataset.nombre;
            ocultarMensajeGas();

            return true;

        }

        return false;

    }

    // ==========================
    // MENSAJE DE RESULTADO
    // ==========================

    function mostrarMensajeGas(texto, tipo) {

        cajaResultadoGas.textContent = texto;
        cajaResultadoGas.className = "resultado-busqueda visible" + (tipo ? " " + tipo : "");

    }

    function ocultarMensajeGas() {

        cajaResultadoGas.className = "resultado-busqueda";
        cajaResultadoGas.textContent = "";

    }

    // ==========================
    // DISTANCIA ENTRE DOS PUNTOS (fórmula de Haversine, en km)
    // ==========================

    function distanciaKmGas(lat1, lng1, lat2, lng2) {

        const R = 6371;
        const dLat = (lat2 - lat1) * Math.PI / 180;
        const dLng = (lng2 - lng1) * Math.PI / 180;

        const a =
            Math.sin(dLat / 2) ** 2 +
            Math.cos(lat1 * Math.PI / 180) *
            Math.cos(lat2 * Math.PI / 180) *
            Math.sin(dLng / 2) ** 2;

        const c = 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1 - a));

        return R * c;

    }

    // ==========================
    // ENCONTRAR LA GASOLINERA MÁS CERCANA A UN PUNTO
    // ==========================

    function encontrarMasCercanaGas(lat, lng) {

        let masCercana = null;
        let menorDistancia = Infinity;

        gasolineras.forEach(g => {

            const d = distanciaKmGas(lat, lng, g.lat, g.lng);

            if (d < menorDistancia) {
                menorDistancia = d;
                masCercana = g;
            }

        });

        return { gasolinera: masCercana, distancia: menorDistancia };

    }

    // ==========================
    // GEOCODIFICAR UNA DIRECCIÓN ESCRITA
    // Usa el geocodificador gratuito de OpenStreetMap (Nominatim).
    // ==========================

    async function geocodificarDireccionGas(texto) {

        const consulta = encodeURIComponent(texto + ", David, Chiriquí, Panamá");
        const url =
            `https://nominatim.openstreetmap.org/search?format=json&limit=1&countrycodes=pa&q=${consulta}`;

        const respuesta = await fetch(url, {
            headers: { "Accept-Language": "es" }
        });

        if (!respuesta.ok) {
            throw new Error("Error al consultar el geocodificador");
        }

        const datos = await respuesta.json();

        if (datos.length === 0) {
            return null;
        }

        return {
            lat: parseFloat(datos[0].lat),
            lng: parseFloat(datos[0].lon)
        };

    }

    function limpiarMarcadorBusquedaGas() {

        if (marcadorBusquedaGas) {
            map.removeLayer(marcadorBusquedaGas);
            marcadorBusquedaGas = null;
        }

    }

    // ==========================
    // RESALTAR LA GASOLINERA MÁS CERCANA A UN PUNTO DE REFERENCIA
    // (usado tanto por la búsqueda de dirección como por "Mi ubicación")
    // ==========================

    function resaltarMasCercana(lat, lng, etiquetaPunto) {

        // Quita filtros activos y muestra todas las gasolineras, para
        // calcular la más cercana sobre el conjunto completo
        mostrarTodasLasGasolineras();

        // Pin del punto de referencia (dirección buscada / mi ubicación)
        limpiarMarcadorBusquedaGas();

        marcadorBusquedaGas = L.circleMarker([lat, lng], {
            radius: 9,
            color: "#B02A2A",
            fillColor: "#E05757",
            fillOpacity: 0.9,
            weight: 2
        })
            .addTo(map)
            .bindPopup("<b>📍 " + etiquetaPunto + "</b>");

        const { gasolinera, distancia } = encontrarMasCercanaGas(lat, lng);

        if (!gasolinera) {
            return;
        }

        // Resaltar la tarjeta correspondiente
        tarjetasGas.forEach(c => c.classList.remove("resaltado"));

        const tarjeta = document.querySelector('.card-gasolinera[data-nombre="' + gasolinera.nombre + '"]');

        if (tarjeta) {
            tarjeta.style.display = "flex";
            tarjeta.classList.add("resaltado");
            tarjeta.scrollIntoView({ behavior: "smooth", block: "center" });

            setTimeout(() => {
                tarjeta.classList.remove("resaltado");
            }, 2500);
        }

        // Abrir el popup del marcador más cercano
        const marker = marcadoresPorNombre[gasolinera.nombre];

        if (marker) {
            marker.openPopup();
        }

        // Encuadrar el mapa para que se vean ambos puntos
        if (marker) {
            const grupo = L.featureGroup([marcadorBusquedaGas, marker]);
            map.fitBounds(grupo.getBounds().pad(0.4));
        }

        mostrarMensajeGas(
            "La gasolinera más cercana es \"" + gasolinera.nombre + "\", a " +
            distancia.toFixed(1) + " km."
        );

    }

    // ==========================
    // MANEJAR BÚSQUEDA (botón "Buscar" / tecla Enter)
    // 1) Si el texto coincide con el nombre de alguna gasolinera, se va
    //    directo a esa tarjeta/marcador.
    // 2) Si no coincide con ningún nombre, se interpreta como una
    //    dirección: se geocodifica y se resalta la gasolinera más cercana.
    // ==========================

    async function manejarBusquedaGas() {

        const texto = inputBuscarGas.value.trim();

        if (!texto) {
            return;
        }

        ocultarSugerenciasGas();

        const encontrada = irATarjetaGas(texto);

        if (encontrada) {
            return;
        }

        mostrarMensajeGas("Buscando \"" + texto + "\"...", "cargando");

        try {

            const coords = await geocodificarDireccionGas(texto);

            if (!coords) {
                mostrarMensajeGas(
                    "No se pudo encontrar esa dirección. Intenta ser más específico.",
                    "error"
                );
                return;
            }

            resaltarMasCercana(coords.lat, coords.lng, "Dirección buscada");

        } catch (error) {

            console.error(error);
            mostrarMensajeGas(
                "Ocurrió un error al buscar esa dirección. Intenta de nuevo.",
                "error"
            );

        }

    }

    if (inputBuscarGas) {

        inputBuscarGas.addEventListener("input", (e) => {
            mostrarSugerenciasGas(obtenerCoincidenciasGas(e.target.value));
        });

        inputBuscarGas.addEventListener("keydown", (e) => {

            if (e.key === "Enter") {
                e.preventDefault();
                manejarBusquedaGas();
            }

            if (e.key === "Escape") {
                ocultarSugerenciasGas();
            }

        });

    }

    if (btnBuscarGas) {

        btnBuscarGas.addEventListener("click", () => {
            manejarBusquedaGas();
        });

    }

    document.addEventListener("click", (e) => {
        if (!e.target.closest(".search")) {
            ocultarSugerenciasGas();
        }
    });


    // ==========================
    // FILTRO POR ESTRELLAS
    // ==========================

    const ratingChecksGas = document.querySelectorAll(".rating-filter");

    ratingChecksGas.forEach(check => {

        check.addEventListener("change", () => {

            // Solo permitir una calificación activa a la vez
            ratingChecksGas.forEach(c => {
                if (c !== check) {
                    c.checked = false;
                }
            });

            filtrarGasolinerasPorEstrella();

        });

    });

    function filtrarGasolinerasPorEstrella() {

        const activos = [];

        ratingChecksGas.forEach(check => {
            if (check.checked) {
                activos.push(parseInt(check.value));
            }
        });

        tarjetasGas.forEach(card => {

            const rating = parseFloat(card.dataset.rating);

            if (activos.length === 0) {
                card.style.display = "flex";
            } else {
                const mostrar = activos.some(valor => rating >= valor);
                card.style.display = mostrar ? "flex" : "none";
            }

        });

    }

    const btnLimpiarGas = document.getElementById("limpiarFiltros");

    if (btnLimpiarGas) {

        btnLimpiarGas.addEventListener("click", () => {
            filtros.forEach(f => f.checked = false);
            ratingChecksGas.forEach(check => { check.checked = false; });
            mostrarGasolineras();
            filtrarGasolinerasPorEstrella();
            limpiarMarcadorBusquedaGas();
            ocultarMensajeGas();
        });

    }

});


// =====================================================
// SMARTDRIVER - TRADUCCIÓN DE RECURSOS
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

        // HEADER
        navInicio: "INICIO",
        navCatalogo: "CATÁLOGO",
        navRecursos: "RECURSOS",
        navContacto: "CONTACTO",


        // BANNER
        titulo: "GASOLINERÍAS EN PANAMÁ",

        texto:
            "Encuentra gasolinerías confiables cerca de ti.",

        // BUSCADOR
        busqueda:
            "Buscar por nombre de gasolinera",

        miUbicacion:
            "MI UBICACIÓN",

        // FILTROS
        "tipo-gasolina":
            "Tipo de Gasolina",

        gasolina95:
            "Gasolina 95",

        gasolina91:
            "Gasolina 91",

        diesel:
            "Diesel",

        "horario-atencion":
            "Horario de Atención",

        abiertoAhora:
            "Abierto ahora",

        veinticuatroHoras:
            "24 Horas",

        // CALIFICACIÓN
        "calificacion-minima":
            "Calificación Mínima",

        limpiarFiltros:
            "Limpiar Filtros",

        // ESTACIÓN TERPEL
        "estacion-terpel":
            "Estación Terpel | Dos Pinos",

        "tipo-estacion":
            "Gasolinería",

        "direccion-estacion":
            "Ibu Cementerio, David, Provincia de Chiriquí",

        "horario-estacion":
            "Abierto las 24 horas",

        // ESTACIÓN DELTA
        "estacion-delta":
            "Delta | Valbuena",

        "tipo-estacion2":
            "Gasolinería",

        "direccion-estacion2":
            "Centro de, Carr. Panamericana, Ave. 4a Este, desvío, David, Chiriquí",

        "horario-estacion2":
            "Abierto • Cierra a las 6PM",

        // CONTACTO
        contactoTag:
            "CONTACTO",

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

        // FOOTER
        footerDescription:
            "Conduce informado, llega seguro",

        horarioTitle:
            "Lunes a Viernes"
    },


    // =================================================
    // ENGLISH
    // =================================================

    en: {

        // HEADER
        navInicio:
            "HOME",

        navCatalogo:
            "CATALOG",

        navRecursos:
            "RESOURCES",

        navContacto:
            "CONTACT",

        // BANNER
        titulo:
            "GAS STATIONS IN PANAMA",

        texto:
            "Find reliable gas stations near you.",

        // SEARCH
        busqueda:
            "Search by gas station name",

        miUbicacion:
            "MY LOCATION",

        // FILTERS
        "tipo-gasolina":
            "Fuel Type",

        gasolina95:
            "95 Gasoline",

        gasolina91:
            "91 Gasoline",

        diesel:
            "Diesel",

        "horario-atencion":
            "Opening Hours",

        abiertoAhora:
            "Open now",

        veinticuatroHoras:
            "24 Hours",

        // RATING
        "calificacion-minima":
            "Minimum Rating",

        limpiarFiltros:
            "Clear Filters",

        // TERPEL
        "estacion-terpel":
            "Terpel Station | Dos Pinos",

        "tipo-estacion":
            "Gas Station",

        "direccion-estacion":
            "Ibu Cemetery, David, Chiriquí Province",

        "horario-estacion":
            "Open 24 hours",

        // DELTA
        "estacion-delta":
            "Delta | Valbuena",

        "tipo-estacion2":
            "Gas Station",

        "direccion-estacion2":
            "Pan-American Highway, 4a Este Ave., turnoff, David, Chiriquí",

        "horario-estacion2":
            "Open • Closes at 6 PM",

        // CONTACT
        contactoTag:
            "CONTACT",

        contactoTitle:
            "We're here to help",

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
            "Monday to Friday"
    }

};


// =====================================================
// APLICAR IDIOMA
// =====================================================

function aplicarIdioma(idioma) {

    const textos = traducciones[idioma];

    if (!textos) return;


    // -----------------------------------------------
    // GUARDAR IDIOMA
    // -----------------------------------------------

    localStorage.setItem(
        "idiomaSmartDriver",
        idioma
    );


    // -----------------------------------------------
    // CAMBIAR LANG DEL HTML
    // -----------------------------------------------

    document.documentElement.lang = idioma;


    // -----------------------------------------------
    // TRADUCIR TODOS LOS IDs
    // -----------------------------------------------

    Object.keys(textos).forEach(id => {

        const elemento =
            document.getElementById(id);

        if (!elemento) return;

        elemento.textContent = textos[id];

    });


    // -----------------------------------------------
    // PLACEHOLDER DEL BUSCADOR
    // -----------------------------------------------

    const buscador =
        document.getElementById("busqueda");

    if (buscador) {

        buscador.placeholder =
            textos.busqueda;

    }

}


// =====================================================
// BOTÓN ESPAÑOL
// =====================================================

if (btnES) {

    btnES.addEventListener("click", function () {

        aplicarIdioma("es");

    });

}


// =====================================================
// BOTÓN INGLÉS
// =====================================================

if (btnEN) {

    btnEN.addEventListener("click", function () {

        aplicarIdioma("en");

    });

}


// =====================================================
// CARGAR IDIOMA GUARDADO
// =====================================================

document.addEventListener(
    "DOMContentLoaded",
    function () {

        const idiomaGuardado =
            localStorage.getItem(
                "idiomaSmartDriver"
            ) || "es";

        aplicarIdioma(idiomaGuardado);

    }
);