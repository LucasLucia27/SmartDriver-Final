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
    // LLANTAS Y REPUESTOS
    // (deben coincidir EXACTO con el data-nombre de las tarjetas en el HTML)
    // Coordenadas verificadas contra Google Places (David, Chiriquí, Panamá)
    // ==========================

    const llantasRepuestos = [

        {
            nombre: "Llantas La Económica",
            tipo: ["Llantas"],
            lat: 8.434065,
            lng: -82.425621,
            horario: "24 horas"
        },

        {
            nombre: "Linglong",
            tipo: ["Llantas"],
            lat: 8.441936,
            lng: -82.433147,
            horario: "24 horas"
        },

        {
            nombre: "KOSMOLLANTAS",
            tipo: ["Llantas"],
            lat: 8.423157,
            lng: -82.429958,
            horario: "24 horas"
        },

        {
            nombre: "Repuestos Atlantico",
            tipo: ["Repuestos"],
            lat: 8.427856,
            lng: -82.438772,
            horario: "24 horas"
        },

        {
            nombre: "Auto Repuesto y Accesorios David",
            tipo: ["Repuestos"],
            lat: 8.439406,
            lng: -82.423912,
            horario: "24 horas"
        },

        {
            nombre: "Auto Partes Las Américas",
            tipo: ["Repuestos"],
            lat: 8.434763,
            lng: -82.427516,
            horario: "24 horas"
        },

        {
            nombre: "Auto Partes Axel",
            tipo: ["Repuestos"],
            lat: 8.428659,
            lng: -82.438805,
            horario: "24 horas"
        }

    ];

    let marcadores = [];
    let marcadoresPorNombre = {};

    // ==========================
    // MOSTRAR LLANTAS Y REPUESTOS
    // ==========================

    function mostrarLlantasRepuestos(filtro = null) {

        marcadores.forEach(m => map.removeLayer(m));

        marcadores = [];
        marcadoresPorNombre = {};

        llantasRepuestos.forEach(l => {

            if (filtro === null || l.tipo.includes(filtro)) {

                const marker = L.marker([l.lat, l.lng])
                    .addTo(map)
                    .bindPopup(
                        "<b>" +
                        l.nombre +
                        "</b><br><br>" +
                        "<b>Categoría:</b><br>" +
                        l.tipo.join("<br>") +
                        "<br><br>" +
                        "<b>Horario:</b><br>" +
                        l.horario
                    );

                marcadores.push(marker);
                marcadoresPorNombre[l.nombre] = marker;

            }

        });

    }

    mostrarLlantasRepuestos();

    // ==========================
    // FILTROS DE CATEGORÍA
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

                mostrarLlantasRepuestos();

                return;

            }

            const texto = filtro.value;

            mostrarLlantasRepuestos(texto);

        });

    });

    // Quita todos los filtros activos (usado antes de buscar por dirección,
    // para que el negocio más cercano se calcule sobre todos)
    function mostrarTodosLosLlantasRepuestos() {

        filtros.forEach(f => f.checked = false);
        ratingChecksLlantas.forEach(c => c.checked = false);

        mostrarLlantasRepuestos();
        filtrarLlantasPorEstrella();

    }

    // ==========================
    // MI UBICACIÓN
    // También resalta el negocio más cercano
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

                resaltarMasCercanoLlantas(lat, lng, "Mi ubicación");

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

    const inputBuscarLlantas = document.getElementById("busqueda");
    const listaSugerenciasLlantas = document.getElementById("sugerencias");
    const btnBuscarLlantas = document.getElementById("btnBuscar");
    const tarjetasLlantas = Array.from(document.querySelectorAll(".card-llanta"));
    const cajaResultadoLlantas = document.getElementById("resultadoBusqueda");

    let marcadorBusquedaLlantas = null; // pin de la dirección buscada / mi ubicación

    function obtenerCoincidenciasLlantas(texto) {

        const busqueda = texto.toLowerCase().trim();

        if (!busqueda) {
            return [];
        }

        return tarjetasLlantas
            .map(card => card.dataset.nombre)
            .filter(nombre => nombre.toLowerCase().includes(busqueda));

    }

    function mostrarSugerenciasLlantas(nombres) {

        listaSugerenciasLlantas.innerHTML = "";

        if (nombres.length === 0) {
            listaSugerenciasLlantas.style.display = "none";
            return;
        }

        nombres.forEach(nombre => {

            const li = document.createElement("li");
            li.textContent = nombre;

            li.addEventListener("click", () => {
                inputBuscarLlantas.value = nombre;
                ocultarSugerenciasLlantas();
                irATarjetaLlantas(nombre);
            });

            listaSugerenciasLlantas.appendChild(li);

        });

        listaSugerenciasLlantas.style.display = "block";

    }

    function ocultarSugerenciasLlantas() {
        listaSugerenciasLlantas.style.display = "none";
        listaSugerenciasLlantas.innerHTML = "";
    }

    function irATarjetaLlantas(texto) {

        const busqueda = texto.toLowerCase().trim();

        if (!busqueda) {
            return false;
        }

        tarjetasLlantas.forEach(c => c.classList.remove("resaltado"));

        const objetivo =
            tarjetasLlantas.find(c => c.dataset.nombre.toLowerCase() === busqueda) ||
            tarjetasLlantas.find(c => c.dataset.nombre.toLowerCase().includes(busqueda));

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

            inputBuscarLlantas.value = objetivo.dataset.nombre;
            ocultarMensajeLlantas();

            return true;

        }

        return false;

    }

    // ==========================
    // MENSAJE DE RESULTADO
    // ==========================

    function mostrarMensajeLlantas(texto, tipo) {

        cajaResultadoLlantas.textContent = texto;
        cajaResultadoLlantas.className = "resultado-busqueda visible" + (tipo ? " " + tipo : "");

    }

    function ocultarMensajeLlantas() {

        cajaResultadoLlantas.className = "resultado-busqueda";
        cajaResultadoLlantas.textContent = "";

    }

    // ==========================
    // DISTANCIA ENTRE DOS PUNTOS (fórmula de Haversine, en km)
    // ==========================

    function distanciaKmLlantas(lat1, lng1, lat2, lng2) {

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
    // ENCONTRAR EL NEGOCIO MÁS CERCANO A UN PUNTO
    // ==========================

    function encontrarMasCercanoLlantas(lat, lng) {

        let masCercano = null;
        let menorDistancia = Infinity;

        llantasRepuestos.forEach(l => {

            const d = distanciaKmLlantas(lat, lng, l.lat, l.lng);

            if (d < menorDistancia) {
                menorDistancia = d;
                masCercano = l;
            }

        });

        return { negocio: masCercano, distancia: menorDistancia };

    }

    // ==========================
    // GEOCODIFICAR UNA DIRECCIÓN ESCRITA
    // Usa el geocodificador gratuito de OpenStreetMap (Nominatim).
    // ==========================

    async function geocodificarDireccionLlantas(texto) {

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

    function limpiarMarcadorBusquedaLlantas() {

        if (marcadorBusquedaLlantas) {
            map.removeLayer(marcadorBusquedaLlantas);
            marcadorBusquedaLlantas = null;
        }

    }

    // ==========================
    // RESALTAR EL NEGOCIO MÁS CERCANO A UN PUNTO DE REFERENCIA
    // (usado tanto por la búsqueda de dirección como por "Mi ubicación")
    // ==========================

    function resaltarMasCercanoLlantas(lat, lng, etiquetaPunto) {

        // Quita filtros activos y muestra todos los negocios, para
        // calcular el más cercano sobre el conjunto completo
        mostrarTodosLosLlantasRepuestos();

        // Pin del punto de referencia (dirección buscada / mi ubicación)
        limpiarMarcadorBusquedaLlantas();

        marcadorBusquedaLlantas = L.circleMarker([lat, lng], {
            radius: 9,
            color: "#B02A2A",
            fillColor: "#E05757",
            fillOpacity: 0.9,
            weight: 2
        })
            .addTo(map)
            .bindPopup("<b>📍 " + etiquetaPunto + "</b>");

        const { negocio, distancia } = encontrarMasCercanoLlantas(lat, lng);

        if (!negocio) {
            return;
        }

        // Resaltar la tarjeta correspondiente
        tarjetasLlantas.forEach(c => c.classList.remove("resaltado"));

        const tarjeta = document.querySelector('.card-llanta[data-nombre="' + negocio.nombre + '"]');

        if (tarjeta) {
            tarjeta.style.display = "flex";
            tarjeta.classList.add("resaltado");
            tarjeta.scrollIntoView({ behavior: "smooth", block: "center" });

            setTimeout(() => {
                tarjeta.classList.remove("resaltado");
            }, 2500);
        }

        // Abrir el popup del marcador más cercano
        const marker = marcadoresPorNombre[negocio.nombre];

        if (marker) {
            marker.openPopup();
        }

        // Encuadrar el mapa para que se vean ambos puntos
        if (marker) {
            const grupo = L.featureGroup([marcadorBusquedaLlantas, marker]);
            map.fitBounds(grupo.getBounds().pad(0.4));
        }

        mostrarMensajeLlantas(
            "El negocio más cercano es \"" + negocio.nombre + "\", a " +
            distancia.toFixed(1) + " km."
        );

    }

    // ==========================
    // MANEJAR BÚSQUEDA (botón "Buscar" / tecla Enter)
    // 1) Si el texto coincide con el nombre de algún negocio, se va
    //    directo a esa tarjeta/marcador.
    // 2) Si no coincide con ningún nombre, se interpreta como una
    //    dirección: se geocodifica y se resalta el negocio más cercano.
    // ==========================

    async function manejarBusquedaLlantas() {

        const texto = inputBuscarLlantas.value.trim();

        if (!texto) {
            return;
        }

        ocultarSugerenciasLlantas();

        const encontrado = irATarjetaLlantas(texto);

        if (encontrado) {
            return;
        }

        mostrarMensajeLlantas("Buscando \"" + texto + "\"...", "cargando");

        try {

            const coords = await geocodificarDireccionLlantas(texto);

            if (!coords) {
                mostrarMensajeLlantas(
                    "No se pudo encontrar esa dirección. Intenta ser más específico.",
                    "error"
                );
                return;
            }

            resaltarMasCercanoLlantas(coords.lat, coords.lng, "Dirección buscada");

        } catch (error) {

            console.error(error);
            mostrarMensajeLlantas(
                "Ocurrió un error al buscar esa dirección. Intenta de nuevo.",
                "error"
            );

        }

    }

    if (inputBuscarLlantas) {

        inputBuscarLlantas.addEventListener("input", (e) => {
            mostrarSugerenciasLlantas(obtenerCoincidenciasLlantas(e.target.value));
        });

        inputBuscarLlantas.addEventListener("keydown", (e) => {

            if (e.key === "Enter") {
                e.preventDefault();
                manejarBusquedaLlantas();
            }

            if (e.key === "Escape") {
                ocultarSugerenciasLlantas();
            }

        });

    }

    if (btnBuscarLlantas) {

        btnBuscarLlantas.addEventListener("click", () => {
            manejarBusquedaLlantas();
        });

    }

    document.addEventListener("click", (e) => {
        if (!e.target.closest(".search")) {
            ocultarSugerenciasLlantas();
        }
    });


    // ==========================
    // FILTRO POR ESTRELLAS
    // ==========================

    const ratingChecksLlantas = document.querySelectorAll(".rating-filter");

    ratingChecksLlantas.forEach(check => {

        check.addEventListener("change", () => {

            // Solo permitir una calificación activa a la vez
            ratingChecksLlantas.forEach(c => {
                if (c !== check) {
                    c.checked = false;
                }
            });

            filtrarLlantasPorEstrella();

        });

    });

    function filtrarLlantasPorEstrella() {

        const activos = [];

        ratingChecksLlantas.forEach(check => {
            if (check.checked) {
                activos.push(parseInt(check.value));
            }
        });

        tarjetasLlantas.forEach(card => {

            const rating = parseFloat(card.dataset.rating);

            if (activos.length === 0) {
                card.style.display = "flex";
            } else {
                const mostrar = activos.some(valor => rating >= valor);
                card.style.display = mostrar ? "flex" : "none";
            }

        });

    }

    const btnLimpiarLlantas = document.getElementById("limpiarFiltros");

    if (btnLimpiarLlantas) {

        btnLimpiarLlantas.addEventListener("click", () => {
            filtros.forEach(f => f.checked = false);
            ratingChecksLlantas.forEach(check => { check.checked = false; });
            mostrarLlantasRepuestos();
            filtrarLlantasPorEstrella();
            limpiarMarcadorBusquedaLlantas();
            ocultarMensajeLlantas();
        });

    }

});