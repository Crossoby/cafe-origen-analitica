const { generarVentas } = require("./generador.js");
const ventasDiaUno = require("./datos.js");
const {
    TotalVendido, ventaMayor, totalPorCiudad, primeraVenta,
    clientesRecurrentes, totalCiudadCadena, totalCiudadUnaPasada
} = require("./analitica.js");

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

medirOperaciones();
console.log("Clientes recurrentes del día 1:", clientesRecurrentes(ventasDiaUno));

for (const n of [1000, 2000, 4000, 8000, 16000]) {
    medirRecurrentes(n);
}

compararTotales(generarVentas(10000), "Medellín");
