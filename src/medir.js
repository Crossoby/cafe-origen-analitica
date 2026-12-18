const { generarVentas } = require("./generador.js");
const { TotalVendido, ventaMayor, totalPorCiudad, primeraVenta } = require("./analitica.js");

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

medirOperaciones();
