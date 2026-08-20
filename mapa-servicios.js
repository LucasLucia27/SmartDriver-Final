// =====================================================
// MAPA DE SERVICIOS - lógica funcional
// Centrado en el Distrito de David, Chiriquí
// =====================================================

document.addEventListener("DOMContentLoaded", function () {

    var contenedorMapa = document.getElementById("mapaLeaflet");
    if (!contenedorMapa) return; // la sección no está en esta página

    // ---------- 1. DATOS REALES (Distrito de David, Chiriquí) ----------
    // Mismos negocios y coordenadas que en talleres-recursos2.html,
    // concesionarios-recursos.html, gasolineras-recursos2.html y
    // llantas-repuestos-recursos.html, más los centros de carga eléctrica.
    var puntos = [

        // ---------- TALLERES ----------
        { nombre: "Taller Robinson",                    categoria: "talleres", color: "#1e5dbf", icono: "fa-solid fa-screwdriver-wrench", lat: 8.4322,     lng: -82.4288 },
        { nombre: "Alineamiento Automotriz",             categoria: "talleres", color: "#1e5dbf", icono: "fa-solid fa-screwdriver-wrench", lat: 8.4314,     lng: -82.4374 },
        { nombre: "Auto Paint David",                    categoria: "talleres", color: "#1e5dbf", icono: "fa-solid fa-screwdriver-wrench", lat: 8.4258,     lng: -82.4325 },
        { nombre: "Transmisiones Chiriquí",              categoria: "talleres", color: "#1e5dbf", icono: "fa-solid fa-screwdriver-wrench", lat: 8.4301,     lng: -82.4262 },
        { nombre: "Electromecánica Díaz",                categoria: "talleres", color: "#1e5dbf", icono: "fa-solid fa-screwdriver-wrench", lat: 8.4246,     lng: -82.4298 },
        { nombre: "Autoservicios Marconela",             categoria: "talleres", color: "#1e5dbf", icono: "fa-solid fa-screwdriver-wrench", lat: 8.428209,   lng: -82.440923 },
        { nombre: "Excel Automotriz",                    categoria: "talleres", color: "#1e5dbf", icono: "fa-solid fa-screwdriver-wrench", lat: 8.424659,   lng: -82.432678 },
        { nombre: "Motores Japoneses, Chiriquí",         categoria: "talleres", color: "#1e5dbf", icono: "fa-solid fa-screwdriver-wrench", lat: 8.435473,   lng: -82.424074 },
        { nombre: "Taller Riquinsa",                     categoria: "talleres", color: "#1e5dbf", icono: "fa-solid fa-screwdriver-wrench", lat: 8.436147,   lng: -82.430436 },
        { nombre: "Taller HiG",                          categoria: "talleres", color: "#1e5dbf", icono: "fa-solid fa-screwdriver-wrench", lat: 8.433537,   lng: -82.433687 },
        { nombre: "Taller Ricardo Perez",                categoria: "talleres", color: "#1e5dbf", icono: "fa-solid fa-screwdriver-wrench", lat: 8.445800,   lng: -82.422684 },
        { nombre: "Auto Centro Chiriquí",                categoria: "talleres", color: "#1e5dbf", icono: "fa-solid fa-screwdriver-wrench", lat: 8.443284,   lng: -82.432641 },

        // ---------- CONCESIONARIOS ----------
        { nombre: "Autostar David Chiriquí",             categoria: "concesionarios", color: "#2fa84f", icono: "fa-solid fa-car", lat: 8.430505, lng: -82.441317 },
        { nombre: "Asia Motors-David",                   categoria: "concesionarios", color: "#2fa84f", icono: "fa-solid fa-car", lat: 8.448821, lng: -82.421445 },
        { nombre: "Concesionario Toyota",                categoria: "concesionarios", color: "#2fa84f", icono: "fa-solid fa-car", lat: 8.445824, lng: -82.422575 },
        { nombre: "Concesionario Ford",                  categoria: "concesionarios", color: "#2fa84f", icono: "fa-solid fa-car", lat: 8.446206, lng: -82.425955 },

        // ---------- GASOLINERAS ----------
        { nombre: "Estación Terpel | Dos Pinos",         categoria: "gasolinerias", color: "#ff7a00", icono: "fa-solid fa-gas-pump", lat: 8.416416, lng: -82.417040 },
        { nombre: "Delta | Valbuena",                    categoria: "gasolinerias", color: "#ff7a00", icono: "fa-solid fa-gas-pump", lat: 8.436108, lng: -82.412595 },
        { nombre: "EDS | PUMA David Centro",             categoria: "gasolinerias", color: "#ff7a00", icono: "fa-solid fa-gas-pump", lat: 8.428520, lng: -82.427861 },
        { nombre: "Delta - Vía Boquete",                 categoria: "gasolinerias", color: "#ff7a00", icono: "fa-solid fa-gas-pump", lat: 8.449299, lng: -82.421416 },
        { nombre: "Estación Terpel | San Cristobal",     categoria: "gasolinerias", color: "#ff7a00", icono: "fa-solid fa-gas-pump", lat: 8.415540, lng: -82.442805 },
        { nombre: "Estación Terpel | Dafrón",            categoria: "gasolinerias", color: "#ff7a00", icono: "fa-solid fa-gas-pump", lat: 8.438123, lng: -82.421738 },
        { nombre: "Servicios Valmar Puma, La Lealtad",   categoria: "gasolinerias", color: "#ff7a00", icono: "fa-solid fa-gas-pump", lat: 8.412879, lng: -82.431306 },

        // ---------- CENTROS DE CARGA ----------
        { nombre: "Electric Vehicle Charging Station",   categoria: "carga", color: "#6b3fc9", icono: "fa-solid fa-bolt", lat: 8.428021, lng: -82.438042 },
        { nombre: "Evergo Charging Station - Av. 10a Oeste", categoria: "carga", color: "#6b3fc9", icono: "fa-solid fa-bolt", lat: 8.447138, lng: -82.427690 },
        { nombre: "Evergo Charging Station - David Centro",  categoria: "carga", color: "#6b3fc9", icono: "fa-solid fa-bolt", lat: 8.434059, lng: -82.440264 },
        { nombre: "BMW Destination Charging Station",    categoria: "carga", color: "#6b3fc9", icono: "fa-solid fa-bolt", lat: 8.445777, lng: -82.421946 },
        { nombre: "Evergo Charging Station - José Linton Navarro", categoria: "carga", color: "#6b3fc9", icono: "fa-solid fa-bolt", lat: 8.430657, lng: -82.425354 },
        { nombre: "Porsche Destination Charging",        categoria: "carga", color: "#6b3fc9", icono: "fa-solid fa-bolt", lat: 8.440832, lng: -82.425305 },

        // ---------- LLANTAS Y REPUESTOS ----------
        { nombre: "Llantas La Económica",                categoria: "repuestos", color: "#f4b400", icono: "fa-solid fa-gear", lat: 8.434065, lng: -82.425621 },
        { nombre: "Linglong",                            categoria: "repuestos", color: "#f4b400", icono: "fa-solid fa-gear", lat: 8.441936, lng: -82.433147 },
        { nombre: "KOSMOLLANTAS",                        categoria: "repuestos", color: "#f4b400", icono: "fa-solid fa-gear", lat: 8.423157, lng: -82.429958 },
        { nombre: "Repuestos Atlantico",                 categoria: "repuestos", color: "#f4b400", icono: "fa-solid fa-gear", lat: 8.427856, lng: -82.438772 },
        { nombre: "Auto Repuesto y Accesorios David",    categoria: "repuestos", color: "#f4b400", icono: "fa-solid fa-gear", lat: 8.439406, lng: -82.423912 },
        { nombre: "Auto Partes Las Américas",            categoria: "repuestos", color: "#f4b400", icono: "fa-solid fa-gear", lat: 8.434763, lng: -82.427516 },
        { nombre: "Auto Partes Axel",                    categoria: "repuestos", color: "#f4b400", icono: "fa-solid fa-gear", lat: 8.428659, lng: -82.438805 }

    ];

    var categoriasActivas = new Set(["talleres", "gasolinerias", "carga", "concesionarios", "repuestos"]);
    var textoBusqueda = "";

    // ---------- 2. INICIALIZAR MAPA (centrado en David, Chiriquí) ----------
    var mapa = L.map("mapaLeaflet", { zoomControl: true }).setView([8.4273, -82.4310], 13);

    L.tileLayer("https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png", {
        maxZoom: 19,
        attribution: "&copy; OpenStreetMap"
    }).addTo(mapa);

    var capaMarcadores = L.layerGroup().addTo(mapa);

    function crearIcono(punto) {
        return L.divIcon({
            className: "",
            html: '<div class="map-pin" style="background:' + punto.color + '"><i class="' + punto.icono + '"></i></div>',
            iconSize: [34, 34],
            iconAnchor: [17, 34],
            popupAnchor: [0, -34]
        });
    }

    function coincideBusqueda(punto, texto) {
        if (!texto) return true;
        var t = texto.toLowerCase();
        return punto.nombre.toLowerCase().indexOf(t) !== -1 ||
               punto.categoria.toLowerCase().indexOf(t) !== -1;
    }

    function pintarMarcadores() {
        capaMarcadores.clearLayers();

        puntos
            .filter(function (p) { return categoriasActivas.has(p.categoria); })
            .filter(function (p) { return coincideBusqueda(p, textoBusqueda); })
            .forEach(function (p) {
                L.marker([p.lat, p.lng], { icon: crearIcono(p) })
                    .addTo(capaMarcadores)
                    .bindPopup("<strong>" + p.nombre + "</strong>");
            });
    }

    pintarMarcadores();

    // ---------- 3. CHECKBOXES DE FILTRO ----------
    document.querySelectorAll(".filtro-check").forEach(function (chk) {
        chk.addEventListener("change", function () {
            var categoria = chk.getAttribute("data-categoria");
            if (chk.checked) {
                categoriasActivas.add(categoria);
            } else {
                categoriasActivas.delete(categoria);
            }
            pintarMarcadores();
        });
    });

    // ---------- 4. BUSCADORES (arriba y abajo, sincronizados) ----------
    var inputTop = document.getElementById("buscarMapaTop");
    var inputBottom = document.getElementById("buscarMapaBottom");
    var btnTop = document.getElementById("btnBuscarMapaTop");
    var btnBottom = document.getElementById("btnBuscarMapaBottom");

    function actualizarBusqueda(valor, origen) {
        textoBusqueda = valor;
        if (origen !== inputTop && inputTop) inputTop.value = valor;
        if (origen !== inputBottom && inputBottom) inputBottom.value = valor;
        pintarMarcadores();
    }

    if (inputTop) {
        inputTop.addEventListener("input", function () {
            actualizarBusqueda(inputTop.value, inputTop);
        });
    }
    if (inputBottom) {
        inputBottom.addEventListener("input", function () {
            actualizarBusqueda(inputBottom.value, inputBottom);
        });
    }
    if (btnTop) btnTop.addEventListener("click", function () { pintarMarcadores(); });
    if (btnBottom) btnBottom.addEventListener("click", function () { pintarMarcadores(); });

    // ---------- 5. BOTÓN "ABRIR MAPA INTERACTIVO" ----------
    var btnAbrirMapa = document.getElementById("btnAbrirMapa");
    if (btnAbrirMapa) {
        btnAbrirMapa.addEventListener("click", function () {
            var query = textoBusqueda ? textoBusqueda : "talleres, gasolineras y concesionarios en David, Chiriquí";
            var url = "https://www.google.com/maps/search/?api=1&query=" + encodeURIComponent(query);
            window.open(url, "_blank");
        });
    }
});