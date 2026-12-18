const assert = require("node:assert/strict");
const ventasDiarias = require("./ventasDiarias.js");
const ventas = require("./datos.js");
const catalogo = require("./catalogo.js");
const {
    comboRegaloBruta, comboRegalo, productoEstrellaPorCiudad, primerClienteUnico,
    mejorSemanaBruta, mejorSemana, parMasCercano, totalesSeptiembre,
    clientesRecurrentesSet, clientesRecurrentesMap, comprasPorCliente, TotalVendido
} = require("./analitica.js");

function probarCombos() {
    for (const buscar of [comboRegaloBruta, comboRegalo]) {
        assert.deepEqual(buscar(catalogo, 87000), [catalogo[1], catalogo[2]]);
        assert.deepEqual(buscar(catalogo, 61000), [catalogo[0], catalogo[4]]);
        assert.equal(buscar(catalogo, 40000), null);
        assert.equal(buscar([catalogo[0]], 52000), null);
        assert.equal(buscar([], 87000), null);
    }
}

function probarFrecuencias() {
    assert.deepEqual(productoEstrellaPorCiudad(ventas), {
        "Medellín": "Origen Huila 500 g",
        "Bogotá": "Origen Nariño 250 g",
        "Cali": "Prensa francesa",
        "Pereira": "Origen Huila 500 g"
    });
    assert.deepEqual(productoEstrellaPorCiudad([]), {});
    assert.equal(primerClienteUnico(ventas), "C04");
    assert.equal(primerClienteUnico([]), null);
    assert.equal(primerClienteUnico([ventas[0], ventas[3]]), null);
}

function probarSemanas() {
    for (const calcular of [mejorSemanaBruta, mejorSemana]) {
        assert.deepEqual(calcular(ventasDiarias, 7), { inicio: 24, total: 3670 });
        assert.deepEqual(calcular([8, 5, 8], 1), { inicio: 1, total: 8 });
        assert.deepEqual(calcular([8, 5, 8], 3), { inicio: 1, total: 21 });
        assert.equal(calcular([8, 5, 8], 4), null);
        assert.equal(calcular([], 7), null);
        assert.equal(calcular([1], 0), null);
    }
}

function probarPresupuestos() {
    const original = [...catalogo];
    assert.deepEqual(parMasCercano(catalogo, 100000), [catalogo[3], catalogo[5]]);
    assert.deepEqual(parMasCercano(catalogo, 140000), [catalogo[2], catalogo[6]]);
    assert.equal(parMasCercano(catalogo, 40000), null);
    assert.equal(parMasCercano([], 100000), null);
    assert.deepEqual(catalogo, original);
}

function probarReporte() {
    const compras = comprasPorCliente(ventas);
    assert.deepEqual(clientesRecurrentesMap(ventas, compras), ["C01", "C02", "C03"]);
    assert.deepEqual(clientesRecurrentesSet(ventas).sort(), ["C01", "C02", "C03"]);
    assert.equal(primerClienteUnico(ventas, compras), "C04");

    const dias = totalesSeptiembre(ventas);
    assert.equal(dias.length, 30);
    assert.equal(dias[0], 110000);
    assert.equal(dias[6], 0);
    assert.equal(dias.reduce((total, valor) => total + valor, 0), TotalVendido(ventas));
}

probarReporte();
probarCombos();
probarFrecuencias();
probarSemanas();
probarPresupuestos();
console.log("Pruebas correctas.");
