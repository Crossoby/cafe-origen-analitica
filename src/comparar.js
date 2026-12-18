const assert = require("node:assert/strict");
const ventasDiaUno = require("./datos.js");
const { generarVentas } = require("./generador.js");
const {
    clientesRecurrentes, clientesRecurrentesSet, clientesRecurrentesMap
} = require("./analitica.js");

function comprobarClientes(ventas) {
    const original = clientesRecurrentes(ventas).sort();
    const conSet = clientesRecurrentesSet(ventas).sort();
    const conMap = clientesRecurrentesMap(ventas).sort();

    assert.deepEqual(conSet, original);
    assert.deepEqual(conMap, original);
    assert.equal(new Set(conSet).size, conSet.length);
    console.log(ventas.length, "ventas. Coinciden los", original.length, "clientes recurrentes.");
}

function medir(etiqueta, funcion, ...argumentos) {
    console.time(etiqueta);
    const resultado = funcion(...argumentos);
    console.timeEnd(etiqueta);
    return resultado;
}

function compararClientes() {
    comprobarClientes(ventasDiaUno);
    comprobarClientes(generarVentas(5000));

    for (const n of [1000, 10000, 100000]) {
        const ventas = generarVentas(n);
        console.log("\nClientes recurrentes con", n, "ventas");

        if (n < 100000 || process.argv.includes("--completa")) {
            medir("Original", clientesRecurrentes, ventas);
        }

        medir("Set", clientesRecurrentesSet, ventas);
        medir("Map", clientesRecurrentesMap, ventas);
    }
}

compararClientes();
