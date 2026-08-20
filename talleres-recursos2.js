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
    // TALLERES
    // (deben coincidir EXACTO con el data-nombre de las tarjetas en el HTML)
    // ==========================

    const talleres = [
    { nombre: "Taller Robinson", tipo: ["Mecánica General"], lat: 8.4322, lng: -82.4288, rating: 4.4 },


    { nombre: "Alineamiento Automotriz", tipo: ["Mecánica General", "Electromecánica"], lat: 8.4314, lng: -82.4374, rating: 4.7 },


    { nombre: "Auto Paint David", tipo: ["Enderezado y pintura"], lat: 8.4258, lng: -82.4325, rating: 4.2 },


    { nombre: "Transmisiones Chiriquí", tipo: ["Transmisión"], lat: 8.4301, lng: -82.4262, rating: 4.5 },
    

    { nombre: "Electromecánica Díaz", tipo: ["Electromecánica"], lat: 8.4246, lng: -82.4298, rating: 4.3 },


    { nombre: "autoservicios Marconela", tipo: ["Mecanica General", "Electromecanica", "Enderezado y pintura", "Transmision"], lat: 8.428209, lng: -82.440923, rating: 4.1 },


    { nombre: "Excel automotriz", tipo: ["Mecanica General", "Enderezado y pintura", "Transmision"], lat: 8.424659, lng: -82.432678, rating: 4.6 },


    { nombre: "Motores japoneses, Chiriquí", tipo: ["Mecánica General", "Electromecánica", "Transmisión", "Enderezado y pintura"], lat: 8.435473, lng: -82.424074, rating: 4.8 },


    { nombre: "Taller Riquinsa", tipo: ["Mecánica General", "Enderezado y pintura"], lat: 8.436147, lng: -82.430436, rating: 4.0 },


    { nombre: "Taller HiG", tipo: ["Electromecánica", "Mecanica General", "Transmision"], lat: 8.433537, lng: -82.433687, rating: 4.4 },


    { nombre: "Taller Ricardo Perez", tipo: ["Mecánica General", "Electromecánica", "Enderezado y pintura", "Transmisión"], lat: 8.445800, lng: -82.422684, rating: 4.9 },


    { nombre: "Auto Centro Chiriquí", tipo: ["Mecánica General", "Transmisión"], lat: 8.443284, lng: -82.432641, rating: 4.3 },


];


    let marcadores = [];
    let marcadoresPorNombre = {};

    let filtroServicioActivo = null;
    let filtroRatingActivo = null;

    function mostrarTalleres() {

        marcadores.forEach(m => map.removeLayer(m));
        marcadores = [];
        marcadoresPorNombre = {};

        talleres.forEach(t => {

            const pasaServicio = filtroServicioActivo === null || t.tipo.includes(filtroServicioActivo);
            const pasaRating = filtroRatingActivo === null || t.rating >= filtroRatingActivo;

            if (pasaServicio && pasaRating) {

                const marker = L.marker([t.lat, t.lng])
                    .addTo(map)
                    .bindPopup("<b>" + t.nombre + "</b><br>" + t.tipo.join(", "));

                marcadores.push(marker);
                marcadoresPorNombre[t.nombre] = marker;
            }
        });
    }

    function filtrarTarjetas() {

        document.querySelectorAll(".card-taller").forEach(card => {

            const tipos = (card.dataset.tipo || "").split(",").map(s => s.trim());
            const rating = parseFloat(card.dataset.rating);

            const pasaServicio = filtroServicioActivo === null || tipos.includes(filtroServicioActivo);
            const pasaRating = filtroRatingActivo === null || rating >= filtroRatingActivo;

            card.style.display = (pasaServicio && pasaRating) ? "" : "none";
        });
    }

    function aplicarFiltros() {
        mostrarTalleres();
        filtrarTarjetas();
    }

    mostrarTalleres();

    // ==========================
    // FILTRO DE SERVICIO
    // ==========================

    const filtros = document.querySelectorAll(".filtros input");

    filtros.forEach(filtro => {

        filtro.addEventListener("change", () => {

            filtros.forEach(f => { if (f !== filtro) f.checked = false; });

            filtroServicioActivo = filtro.checked ? filtro.parentElement.textContent.trim() : null;

            aplicarFiltros();
        });
    });

    // ==========================
    // FILTRO DE CALIFICACIÓN MÍNIMA
    // ==========================

    const filtrosRating = document.querySelectorAll(".rating-filter");

    filtrosRating.forEach(filtro => {

        filtro.addEventListener("change", () => {

            filtrosRating.forEach(f => { if (f !== filtro) f.checked = false; });

            filtroRatingActivo = filtro.checked ? parseFloat(filtro.value) : null;

            aplicarFiltros();
        });
    });

    // ==========================
    // LIMPIAR FILTROS
    // ==========================

    const btnLimpiarFiltros = document.getElementById("limpiarFiltros");

    if (btnLimpiarFiltros) {

        btnLimpiarFiltros.addEventListener("click", () => {

            filtros.forEach(f => f.checked = false);
            filtrosRating.forEach(f => f.checked = false);

            filtroServicioActivo = null;
            filtroRatingActivo = null;

            aplicarFiltros();
        });
    }

    // Quita todos los filtros activos (usado antes de buscar por dirección,
    // para que el taller más cercano se calcule sobre todos los talleres)
    function mostrarTodosLosTalleres() {

        filtros.forEach(f => f.checked = false);
        filtrosRating.forEach(f => f.checked = false);

        filtroServicioActivo = null;
        filtroRatingActivo = null;

        aplicarFiltros();
    }

    // ==========================
    // BÚSQUEDA DE TALLERES (por nombre, con autocompletado)
    // ==========================

    const inputBusqueda = document.getElementById("busqueda");
    const listaSugerencias = document.getElementById("sugerencias");
    const btnBuscar = document.getElementById("btnBuscar");
    const cajaResultado = document.getElementById("resultadoBusqueda");

    let marcadorBusqueda = null; // pin de la dirección buscada / mi ubicación

    function irATaller(nombre) {

        const taller = talleres.find(t => t.nombre === nombre);
        const marker = marcadoresPorNombre[nombre];

        if (taller && marker) {
            map.setView([taller.lat, taller.lng], 16);
            marker.openPopup();
        }

        const tarjeta = document.querySelector('.card-taller[data-nombre="' + nombre + '"]');

        if (tarjeta) {
            tarjeta.style.display = "";
            tarjeta.scrollIntoView({ behavior: "smooth", block: "center" });
            tarjeta.classList.add("resaltado");
            setTimeout(() => tarjeta.classList.remove("resaltado"), 1500);
        }

        inputBusqueda.value = nombre;
        listaSugerencias.style.display = "none";
        ocultarMensaje();
    }

    inputBusqueda.addEventListener("input", () => {

        const texto = inputBusqueda.value.trim().toLowerCase();
        listaSugerencias.innerHTML = "";

        if (texto === "") {
            listaSugerencias.style.display = "none";
            return;
        }

        const coincidencias = talleres.filter(t =>
            t.nombre.toLowerCase().includes(texto)
        );

        if (coincidencias.length === 0) {
            listaSugerencias.style.display = "none";
            return;
        }

        coincidencias.forEach(t => {
            const li = document.createElement("li");
            li.textContent = t.nombre;
            li.addEventListener("click", () => irATaller(t.nombre));
            listaSugerencias.appendChild(li);
        });

        listaSugerencias.style.display = "block";
    });

    document.addEventListener("click", (e) => {
        if (!e.target.closest(".search")) {
            listaSugerencias.style.display = "none";
        }
    });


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
    // ENCONTRAR EL TALLER MÁS CERCANO A UN PUNTO
    // ==========================

    function encontrarMasCercano(lat, lng) {

        let masCercano = null;
        let menorDistancia = Infinity;

        talleres.forEach(t => {

            const d = distanciaKm(lat, lng, t.lat, t.lng);

            if (d < menorDistancia) {
                menorDistancia = d;
                masCercano = t;
            }

        });

        return { taller: masCercano, distancia: menorDistancia };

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
    // RESALTAR EL TALLER MÁS CERCANO A UN PUNTO DE REFERENCIA
    // (usado tanto por la búsqueda de dirección como por "Mi ubicación")
    // ==========================

    function resaltarMasCercano(lat, lng, etiquetaPunto) {

        // Quita filtros activos y muestra todos los talleres, para
        // calcular el más cercano sobre el conjunto completo
        mostrarTodosLosTalleres();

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

        const { taller, distancia } = encontrarMasCercano(lat, lng);

        if (!taller) {
            return;
        }

        // Resaltar la tarjeta correspondiente
        document.querySelectorAll(".card-taller.resaltado")
            .forEach(t => t.classList.remove("resaltado"));

        const tarjeta = document.querySelector('.card-taller[data-nombre="' + taller.nombre + '"]');

        if (tarjeta) {
            tarjeta.classList.add("resaltado");
            tarjeta.scrollIntoView({ behavior: "smooth", block: "center" });
        }

        // Abrir el popup del marcador más cercano
        const marker = marcadoresPorNombre[taller.nombre];

        if (marker) {
            marker.openPopup();
        }

        // Encuadrar el mapa para que se vean ambos puntos
        if (marker) {
            const grupo = L.featureGroup([marcadorBusqueda, marker]);
            map.fitBounds(grupo.getBounds().pad(0.4));
        }

        mostrarMensaje(
            "El taller más cercano es \"" + taller.nombre + "\", a " +
            distancia.toFixed(1) + " km."
        );

    }


    // ==========================
    // MANEJAR BÚSQUEDA (botón "Buscar" / tecla Enter)
    // 1) Si el texto coincide con el nombre de algún taller, se va
    //    directo a esa tarjeta/marcador (igual que antes).
    // 2) Si no coincide con ningún nombre, se interpreta como una
    //    dirección: se geocodifica y se resalta el taller más cercano.
    // ==========================

    async function manejarBusqueda() {

        const texto = inputBusqueda.value.trim();

        if (!texto) {
            return;
        }

        const coincidencia = talleres.find(t =>
            t.nombre.toLowerCase().includes(texto.toLowerCase())
        );

        if (coincidencia) {
            irATaller(coincidencia.nombre);
            return;
        }

        listaSugerencias.style.display = "none";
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

    inputBusqueda.addEventListener("keydown", (e) => {
        if (e.key === "Enter") {
            e.preventDefault();
            manejarBusqueda();
        }
    });

    btnBuscar.addEventListener("click", manejarBusqueda);


    // ==========================
    // MI UBICACIÓN
    // También resalta el taller más cercano al usuario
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