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
    // DATOS: CENTROS DE CARGA
    // Una sola fuente de datos alimenta el mapa Y la lista de tarjetas,
    // así ambos siempre muestran lo mismo.
    // ==========================

    const centrosDeCarga = [
        {
            nombre: "Evergo Estación de carga",
            descripcion: "Estación de carga de vehículos",
            direccion: "CHWC+VW3, Av. 10a Oeste, David, Provincia de Chiriquí",
            horario: "Abierto las 24 horas",
            conector: "J1772",
            imagen: "img/evergo.jpg",
            lat: 8.430003,
            lng: -82.430000
        },
        {
            nombre: "Evergo Estación de carga",
            descripcion: "Estación de carga de vehículos",
            direccion: "CHM5+JVH, 362-2, David, Provincia de Chiriquí",
            horario: "Abierto las 24 horas",
            conector: "J1772",
            imagen: "img/evergo2.jpg",
            lat: 8.4340672,
            lng: -82.440131
        },
        {
            nombre: "Evergo Estación de carga",
            descripcion: "Estación de carga de vehículos",
            direccion: "Hotel Ciudad de David",
            horario: "Uso preferente para huéspedes del hotel",
            conector: "J1772",
            imagen: "img/Evergo3.jpg",
            lat: 8.4309567,
            lng: -82.4252972
        }
    ];


    // ==========================
    // REFERENCIAS DEL DOM
    // ==========================

    const contenedorLista = document.getElementById("listaCentros");
    const inputBusqueda = document.getElementById("busqueda");
    const btnBuscar = document.getElementById("btnBuscar");
    const filtroConector = document.getElementById("filtroConector");
    const btnMiUbicacion = document.getElementById("miUbicacion");
    const cajaResultado = document.getElementById("resultadoBusqueda");

    let marcadores = [];
    let marcadorBusqueda = null; // pin de la dirección buscada / mi ubicación


    // ==========================
    // RENDER: MARCADORES EN EL MAPA
    // Guarda el índice de centrosDeCarga en cada marcador para poder
    // encontrarlo luego (p. ej. al resaltar el más cercano).
    // ==========================

    function renderMarcadores(lista) {

        marcadores.forEach(marker => map.removeLayer(marker));
        marcadores = [];

        lista.forEach(centro => {

            const marker = L.marker([centro.lat, centro.lng])
                .addTo(map)
                .bindPopup(
                    "<b>" + centro.nombre + "</b><br>" +
                    centro.direccion + "<br>" +
                    "Conector: " + centro.conector
                );

            marker.centroRef = centro;
            marcadores.push(marker);

        });

    }


    // ==========================
    // RENDER: TARJETAS DE LA LISTA
    // ==========================

    function renderLista(lista) {

        contenedorLista.innerHTML = "";

        if (lista.length === 0) {
            contenedorLista.innerHTML = "<p>No se encontraron centros de carga.</p>";
            return;
        }

        lista.forEach(centro => {

            const card = document.createElement("div");
            card.className = "card-centros";
            card.dataset.nombre = centro.nombre;

            card.innerHTML = `
                <img src="${centro.imagen}" alt="${centro.nombre}">
                <div class="info">
                    <h2>${centro.nombre}</h2>
                    <p>${centro.descripcion}</p>
                    <p>${centro.direccion}</p>
                    <h3>${centro.horario}</h3>
                    <span class="badge-conector">Conector: ${centro.conector}</span>
                </div>
            `;

            card.centroRef = centro;
            contenedorLista.appendChild(card);

        });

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
    // FILTRAR POR NOMBRE (en vivo, mientras se escribe)
    // ==========================

    function aplicarFiltros() {

        limpiarMarcadorBusqueda();
        ocultarMensaje();

        const texto = inputBusqueda.value.toLowerCase().trim();
        const soloJ1772 = filtroConector.checked;

        const filtrados = centrosDeCarga.filter(centro => {

            const coincideTexto = centro.nombre.toLowerCase().includes(texto);
            const coincideConector = !soloJ1772 || centro.conector === "J1772";

            return coincideTexto && coincideConector;

        });

        renderMarcadores(filtrados);
        renderLista(filtrados);

        return filtrados;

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
    // ENCONTRAR EL CENTRO MÁS CERCANO A UN PUNTO
    // ==========================

    function encontrarMasCercano(lat, lng) {

        let masCercano = null;
        let menorDistancia = Infinity;

        centrosDeCarga.forEach(centro => {

            const d = distanciaKm(lat, lng, centro.lat, centro.lng);

            if (d < menorDistancia) {
                menorDistancia = d;
                masCercano = centro;
            }

        });

        return { centro: masCercano, distancia: menorDistancia };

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


    // ==========================
    // RESALTAR EL CENTRO MÁS CERCANO A UN PUNTO DE REFERENCIA
    // (usado tanto por la búsqueda de dirección como por "Mi ubicación")
    // ==========================

    function resaltarMasCercano(lat, lng, etiquetaPunto) {

        // Muestra todos los centros en el mapa y la lista
        renderMarcadores(centrosDeCarga);
        renderLista(centrosDeCarga);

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

        const { centro, distancia } = encontrarMasCercano(lat, lng);

        if (!centro) {
            return;
        }

        // Resaltar la tarjeta correspondiente
        const tarjetas = document.querySelectorAll(".card-centros");
        tarjetas.forEach(t => t.classList.remove("destacada"));

        const tarjeta = Array.from(tarjetas).find(t => t.centroRef === centro);

        if (tarjeta) {
            tarjeta.classList.add("destacada");
            tarjeta.scrollIntoView({ behavior: "smooth", block: "center" });
        }

        // Abrir el popup del marcador más cercano
        const marker = marcadores.find(m => m.centroRef === centro);

        if (marker) {
            marker.openPopup();
        }

        // Encuadrar el mapa para que se vean ambos puntos
        const grupo = L.featureGroup([marcadorBusqueda, marker]);
        map.fitBounds(grupo.getBounds().pad(0.4));

        mostrarMensaje(
            "El centro de carga más cercano es \"" + centro.nombre + "\" (" +
            centro.direccion + "), a " + distancia.toFixed(1) + " km."
        );

    }


    function limpiarMarcadorBusqueda() {

        if (marcadorBusqueda) {
            map.removeLayer(marcadorBusqueda);
            marcadorBusqueda = null;
        }

    }


    // ==========================
    // MANEJAR BÚSQUEDA (botón "Buscar" / tecla Enter)
    // 1) Si el texto coincide con el nombre de algún centro, se filtra
    //    la lista como siempre.
    // 2) Si no coincide con ningún nombre, se interpreta como una
    //    dirección: se geocodifica y se resalta el centro más cercano.
    // ==========================

    async function manejarBusqueda() {

        const texto = inputBusqueda.value.trim();

        if (!texto) {
            aplicarFiltros();
            return;
        }

        const coincidencias = aplicarFiltros();

        if (coincidencias.length > 0) {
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


    // Render inicial
    aplicarFiltros();


    // ==========================
    // EVENTOS: BUSCADOR
    // ==========================

    // Filtra por nombre en vivo mientras se escribe
    inputBusqueda.addEventListener("input", aplicarFiltros);

    // Al hacer clic en "Buscar" o presionar Enter, intenta también
    // interpretar el texto como dirección si no hay coincidencias por nombre
    btnBuscar.addEventListener("click", manejarBusqueda);

    inputBusqueda.addEventListener("keydown", (e) => {

        if (e.key === "Enter") {
            e.preventDefault();
            manejarBusqueda();
        }

    });


    // ==========================
    // EVENTOS: FILTRO DE CONECTOR
    // ==========================

    filtroConector.addEventListener("change", aplicarFiltros);


    // ==========================
    // MI UBICACIÓN
    // También resalta el centro de carga más cercano al usuario
    // ==========================

    btnMiUbicacion.addEventListener("click", () => {

        if (!navigator.geolocation) {
            alert("Tu navegador no soporta geolocalización.");
            return;
        }

        navigator.geolocation.getCurrentPosition(

            function (pos) {

                const lat = pos.coords.latitude;
                const lng = pos.coords.longitude;

                resaltarMasCercano(lat, lng, "Mi ubicación");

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

});