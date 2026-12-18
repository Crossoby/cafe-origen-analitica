const assert = require("node:assert/strict");
const ventasDiarias = require("./ventasDiarias.js");
const ventasDiaUno = require("./datos.js");
const { generarVentas } = require("./generador.js");
const {
    clientesRecurrentes, clientesRecurrentesSet, clientesRecurrentesMap,
    mejorSemanaBruta, mejorSemana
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

function compararSemanas(dias) {
    console.log("\nMejor semana entre", dias.length, "días");
    const bruta = medir("Fuerza bruta", mejorSemanaBruta, dias, 7);
    const ventana = medir("Ventana deslizante", mejorSemana, dias, 7);

    assert.deepEqual(ventana, bruta);
    console.log("Ambas coinciden", ventana);
}

compararClientes();
compararSemanas(ventasDiarias);
const diasAleatorios = Array.from({ length: 100000 }, () => Math.floor(Math.random() * 1000));
compararSemanas(diasAleatorios);
