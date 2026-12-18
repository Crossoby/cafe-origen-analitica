const { generarVentas } = require("./generador.js");
const analitica = require("./analitica.js");
const { pesos, resumen } = require("./reporte.js");
const ventasDiaUno = require("./datos.js");
const {
    TotalVendido, ventaMayor, totalPorCiudad, primeraVenta,
    clientesRecurrentes, totalCiudadCadena, totalCiudadUnaPasada
} = analitica;

function contarOperaciones(funcion, ventas) {
    const contador = { operaciones: 0 };
    funcion(ventas, contador);
    return contador.operaciones;
}

function medirOperaciones() {
    const resultados = [];

    for (const n of [100, 1000, 10000, 100000]) {
        const ventas = generarVentas(n);
        resultados.push({
            n,
            TotalVendido: contarOperaciones(TotalVendido, ventas),
            ventaMayor: contarOperaciones(ventaMayor, ventas),
            totalPorCiudad: contarOperaciones(totalPorCiudad, ventas),
            primeraVenta: contarOperaciones(primeraVenta, ventas)
        });
    }

    console.table(resultados);
}

function medirRecurrentes(n) {
    const ventas = generarVentas(n);
    const etiqueta = n + " ventas";

    console.time(etiqueta);
    clientesRecurrentes(ventas);
    console.timeEnd(etiqueta);
}

function compararTotales(ventas, ciudad) {
    const cadena = totalCiudadCadena(ventas, ciudad);
    const unaPasada = totalCiudadUnaPasada(ventas, ciudad);

    console.table([{
        ventas: ventas.length,
        ciudad,
        cadena,
        unaPasada,
        coinciden: cadena === unaPasada
    }]);
}

function medirTiempo(funcion) {
    const tiempos = [];
    funcion();

    for (let i = 0; i < 5; i++) {
        const inicio = performance.now();
        funcion();
        tiempos.push(performance.now() - inicio);
    }

    tiempos.sort((a, b) => a - b);
    return tiempos[2];
}

function medirInforme() {
    const ventas = generarVentas(10000);
    const ciudad = "Medellín";
    const pruebas = {
        ValorVenta: () => analitica.ValorVenta(ventas[0]),
        primeraVenta: () => primeraVenta(ventas),
        TotalVendido: () => TotalVendido(ventas),
        TotalVendidoM: () => analitica.TotalVendidoM(ventas),
        unidadesVendidas: () => analitica.unidadesVendidas(ventas),
        UnidadesVendidasM: () => analitica.UnidadesVendidasM(ventas),
        ventaMayor: () => ventaMayor(ventas),
        ticketPromedio: () => analitica.ticketPromedio(ventas),
        ventasDeCiudad: () => analitica.ventasDeCiudad(ventas, ciudad),
        ventasDeCiudadM: () => analitica.ventasDeCiudadM(ventas, ciudad),
        ventasDelDia: () => analitica.ventasDelDia(ventas, "2026-09-01"),
        totalPorCiudad: () => totalPorCiudad(ventas),
        unidadesPorProducto: () => analitica.unidadesPorProducto(ventas),
        topProductosPorValor: () => analitica.topProductosPorValor(ventas, 3),
        totalCiudadCadena: () => totalCiudadCadena(ventas, ciudad),
        totalCiudadUnaPasada: () => totalCiudadUnaPasada(ventas, ciudad),
        clientesRecurrentes: () => clientesRecurrentes(ventas),
        pesos: () => pesos(ventas[0].precio),
        resumen: () => resumen(ventas),
        generarVentas: () => generarVentas(10000)
    };

    const resultados = [];
    for (const [nombre, prueba] of Object.entries(pruebas)) {
        resultados.push({ funcion: nombre, milisegundos: medirTiempo(prueba).toFixed(6) });
    }
    console.table(resultados);
}

if (process.argv.includes("--informe")) {
    medirInforme();
} else {
    medirOperaciones();
    console.log("Clientes recurrentes del día 1:", clientesRecurrentes(ventasDiaUno));

    for (const n of [1000, 2000, 4000, 8000, 16000]) {
        medirRecurrentes(n);
    }

    compararTotales(generarVentas(10000), "Medellín");
}
