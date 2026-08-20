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
    // CONCESIONARIOS
    // (deben coincidir EXACTO con el data-nombre de las tarjetas en el HTML)
    // Coordenadas verificadas contra Google Places (David, Chiriquí, Panamá)
    // ==========================

    const concesionarios = [

        {
            nombre: "Autostar David Chiriquí",
            marcas: ["Jeep"],
            lat: 8.430505,
            lng: -82.441317
        },

        {
            nombre: "Asia Motors-David",
            marcas: ["Kia", "Hyundai"],
            lat: 8.448821,
            lng: -82.421445
        },

        {
            nombre: "Concesionario Toyota",
            marcas: ["Toyota"],
            lat: 8.445824,
            lng: -82.422575
        },

        {
            nombre: "Concesionario Ford",
            marcas: ["Ford"],
            lat: 8.446206,
            lng: -82.425955
        }

    ];


    // ==========================
    // MARCADORES
    // ==========================

    let marcadores = [];
    let marcadoresPorNombre = {};

    let filtroMarcaActiva = null;
    let filtroRatingActivo = null;


    function mostrarConcesionarios(filtro = null) {

        marcadores.forEach(marker => {
            map.removeLayer(marker);
        });

        marcadores = [];
        marcadoresPorNombre = {};


        concesionarios.forEach(concesionario => {

            if (
                filtro === null ||
                concesionario.marcas.includes(filtro)
            ) {

                const marker = L.marker([
                    concesionario.lat,
                    concesionario.lng
                ])
                .addTo(map)
                .bindPopup(
                    "<b>" +
                    concesionario.nombre +
                    "</b><br><br>" +
                    "<b>Marcas:</b><br>" +
                    concesionario.marcas.join("<br>")
                );

                marcadores.push(marker);
                marcadoresPorNombre[concesionario.nombre] = marker;

            }

        });

    }


    mostrarConcesionarios();


    // ==========================
    // FILTROS (sidebar de marcas)
    // ==========================

    const filtros = document.querySelectorAll(".filtros input");

    filtros.forEach(filtro => {

        filtro.addEventListener("change", () => {

            filtros.forEach(f => {

                if (f !== filtro) {
                    f.checked = false;
                }

            });


            if (!filtro.checked) {

                filtroMarcaActiva = null;
                mostrarConcesionarios();

                return;

            }


            const texto = filtro.parentElement.textContent.trim();

            filtroMarcaActiva = texto;
            mostrarConcesionarios(texto);

        });

    });

    // Quita todos los filtros activos (usado antes de buscar por dirección,
    // para que el concesionario más cercano se calcule sobre todos)
    function mostrarTodosLosConcesionarios() {

        filtros.forEach(f => f.checked = false);
        ratingChecks.forEach(c => c.checked = false);

        filtroMarcaActiva = null;
        filtroRatingActivo = null;

        mostrarConcesionarios();
        filtrarConcesionarios();

    }


    // ==========================
    // MI UBICACIÓN
    // También resalta el concesionario más cercano
    // ==========================

    let miMarcador = null;


    document
        .querySelector(".miubicacion")
        .addEventListener("click", () => {

            if (!navigator.geolocation) {

                alert(
                    "Tu navegador no soporta geolocalización."
                );

                return;

            }


            navigator.geolocation.getCurrentPosition(

                function (pos) {

                    const lat = pos.coords.latitude;
                    const lng = pos.coords.longitude;

                    resaltarMasCercano(lat, lng, "Mi ubicación");

                },


                function (error) {

                    alert(
                        "No fue posible obtener tu ubicación."
                    );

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

    const inputBuscar = document.getElementById("busqueda");
    const listaSugerencias = document.getElementById("sugerencias");
    const btnBuscar = document.getElementById("btnBuscar");
    const tarjetas = Array.from(document.querySelectorAll(".card-concesionario"));
    const cajaResultado = document.getElementById("resultadoBusqueda");

    let marcadorBusqueda = null; // pin de la dirección buscada / mi ubicación

    // Obtiene los nombres (desde data-nombre de cada tarjeta) que coinciden con lo escrito
    function obtenerCoincidencias(texto) {

        const busqueda = texto.toLowerCase().trim();

        if (!busqueda) {
            return [];
        }

        return tarjetas
            .map(card => card.dataset.nombre)
            .filter(nombre => nombre.toLowerCase().includes(busqueda));

    }

    function mostrarSugerencias(nombres) {

        listaSugerencias.innerHTML = "";

        if (nombres.length === 0) {
            listaSugerencias.style.display = "none";
            return;
        }

        nombres.forEach(nombre => {

            const li = document.createElement("li");
            li.textContent = nombre;

            li.addEventListener("click", () => {
                inputBuscar.value = nombre;
                ocultarSugerencias();
                irATarjeta(nombre);
            });

            listaSugerencias.appendChild(li);

        });

        listaSugerencias.style.display = "block";

    }

    function ocultarSugerencias() {
        listaSugerencias.style.display = "none";
        listaSugerencias.innerHTML = "";
    }

    // Busca la tarjeta correspondiente, hace scroll hacia ella, la resalta
    // y centra el mapa en su marcador
    function irATarjeta(texto) {

        const busqueda = texto.toLowerCase().trim();

        if (!busqueda) {
            return false;
        }

        tarjetas.forEach(c => c.classList.remove("resaltado"));

        // Primero intenta coincidencia exacta, luego coincidencia parcial
        const objetivo =
            tarjetas.find(c => c.dataset.nombre.toLowerCase() === busqueda) ||
            tarjetas.find(c => c.dataset.nombre.toLowerCase().includes(busqueda));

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

            inputBuscar.value = objetivo.dataset.nombre;
            ocultarMensaje();

            return true;

        }

        return false;

    }


    // ==========================
    // MENSAJE DE RESULTADO
    // ==========================

    function mostrarMensaje(texto, tipo) {

        cajaResultado.textContent = texto;
        cajaResultado.className = "resultado-busqueda visible" + (tipo ? " " + tipo : "");

    }

    function ocultarMensaje() {

        cajaResultado.className = "resultado-busqueda";
        cajaResultado.textContent = "";

    }


    // ==========================
    // DISTANCIA ENTRE DOS PUNTOS (fórmula de Haversine, en km)
    // ==========================

    function distanciaKm(lat1, lng1, lat2, lng2) {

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
    // ENCONTRAR EL CONCESIONARIO MÁS CERCANO A UN PUNTO
    // ==========================

    function encontrarMasCercano(lat, lng) {

        let masCercano = null;
        let menorDistancia = Infinity;

        concesionarios.forEach(c => {

            const d = distanciaKm(lat, lng, c.lat, c.lng);

            if (d < menorDistancia) {
                menorDistancia = d;
                masCercano = c;
            }

        });

        return { concesionario: masCercano, distancia: menorDistancia };

    }


    // ==========================
    // GEOCODIFICAR UNA DIRECCIÓN ESCRITA
    // Usa el geocodificador gratuito de OpenStreetMap (Nominatim).
    // ==========================

    async function geocodificarDireccion(texto) {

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


    function limpiarMarcadorBusqueda() {

        if (marcadorBusqueda) {
            map.removeLayer(marcadorBusqueda);
            marcadorBusqueda = null;
        }

    }


    // ==========================
    // RESALTAR EL CONCESIONARIO MÁS CERCANO A UN PUNTO DE REFERENCIA
    // (usado tanto por la búsqueda de dirección como por "Mi ubicación")
    // ==========================

    function resaltarMasCercano(lat, lng, etiquetaPunto) {

        // Quita filtros activos y muestra todos los concesionarios, para
        // calcular el más cercano sobre el conjunto completo
        mostrarTodosLosConcesionarios();

        // Pin del punto de referencia (dirección buscada / mi ubicación)
        limpiarMarcadorBusqueda();

        marcadorBusqueda = L.circleMarker([lat, lng], {
            radius: 9,
            color: "#B02A2A",
            fillColor: "#E05757",
            fillOpacity: 0.9,
            weight: 2
        })
            .addTo(map)
            .bindPopup("<b>📍 " + etiquetaPunto + "</b>");

        const { concesionario, distancia } = encontrarMasCercano(lat, lng);

        if (!concesionario) {
            return;
        }

        // Resaltar la tarjeta correspondiente
        tarjetas.forEach(c => c.classList.remove("resaltado"));

        const tarjeta = document.querySelector('.card-concesionario[data-nombre="' + concesionario.nombre + '"]');

        if (tarjeta) {
            tarjeta.style.display = "flex";
            tarjeta.classList.add("resaltado");
            tarjeta.scrollIntoView({ behavior: "smooth", block: "center" });

            setTimeout(() => {
                tarjeta.classList.remove("resaltado");
            }, 2500);
        }

        // Abrir el popup del marcador más cercano
        const marker = marcadoresPorNombre[concesionario.nombre];

        if (marker) {
            marker.openPopup();
        }

        // Encuadrar el mapa para que se vean ambos puntos
        if (marker) {
            const grupo = L.featureGroup([marcadorBusqueda, marker]);
            map.fitBounds(grupo.getBounds().pad(0.4));
        }

        mostrarMensaje(
            "El concesionario más cercano es \"" + concesionario.nombre + "\", a " +
            distancia.toFixed(1) + " km."
        );

    }


    // ==========================
    // MANEJAR BÚSQUEDA (botón "Buscar" / tecla Enter)
    // 1) Si el texto coincide con el nombre de algún concesionario, se va
    //    directo a esa tarjeta/marcador.
    // 2) Si no coincide con ningún nombre, se interpreta como una
    //    dirección: se geocodifica y se resalta el concesionario más cercano.
    // ==========================

    async function manejarBusqueda() {

        const texto = inputBuscar.value.trim();

        if (!texto) {
            return;
        }

        ocultarSugerencias();

        const encontrado = irATarjeta(texto);

        if (encontrado) {
            return;
        }

        mostrarMensaje("Buscando \"" + texto + "\"...", "cargando");

        try {

            const coords = await geocodificarDireccion(texto);

            if (!coords) {
                mostrarMensaje(
                    "No se pudo encontrar esa dirección. Intenta ser más específico.",
                    "error"
                );
                return;
            }

            resaltarMasCercano(coords.lat, coords.lng, "Dirección buscada");

        } catch (error) {

            console.error(error);
            mostrarMensaje(
                "Ocurrió un error al buscar esa dirección. Intenta de nuevo.",
                "error"
            );

        }

    }

    // Escribir en el buscador -> mostrar sugerencias
    inputBuscar.addEventListener("input", (e) => {
        const coincidencias = obtenerCoincidencias(e.target.value);
        mostrarSugerencias(coincidencias);
    });

    // Enter -> buscar (tarjeta o dirección)
    inputBuscar.addEventListener("keydown", (e) => {

        if (e.key === "Enter") {
            e.preventDefault();
            manejarBusqueda();
        }

        if (e.key === "Escape") {
            ocultarSugerencias();
        }

    });

    // Click en el botón de la lupa -> buscar (tarjeta o dirección)
    btnBuscar.addEventListener("click", () => {
        manejarBusqueda();
    });

    // Click fuera del buscador -> cerrar sugerencias
    document.addEventListener("click", (e) => {
        if (!e.target.closest(".search")) {
            ocultarSugerencias();
        }
    });


    // ==========================
    // FILTRO POR ESTRELLAS
    // ==========================

    const ratingChecks =
        document.querySelectorAll(".rating-filter");


    ratingChecks.forEach(check => {

        check.addEventListener("change", () => {

            filtroRatingActivo = check.checked ? parseFloat(check.value) : null;

            filtrarConcesionarios();

        });

    });


    function filtrarConcesionarios() {

        const activos = [];


        ratingChecks.forEach(check => {

            if (check.checked) {

                activos.push(
                    parseInt(check.value)
                );

            }

        });


        tarjetas.forEach(card => {

            const rating =
                parseFloat(
                    card.dataset.rating
                );


            if (activos.length === 0) {

                card.style.display = "flex";

            } else {

                const mostrar =
                    activos.some(
                        valor => rating >= valor
                    );

                card.style.display =
                    mostrar ? "flex" : "none";

            }

        });

    }


    // ==========================
    // LIMPIAR FILTROS
    // ==========================

    document
        .getElementById("limpiarFiltros")
        .addEventListener("click", () => {

            filtros.forEach(f => f.checked = false);
            filtroMarcaActiva = null;

            ratingChecks.forEach(check => {

                check.checked = false;

            });

            filtroRatingActivo = null;

            mostrarConcesionarios();
            filtrarConcesionarios();
            limpiarMarcadorBusqueda();
            ocultarMensaje();

        });

});