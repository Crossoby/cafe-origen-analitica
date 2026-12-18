const assert = require("node:assert/strict");
const ventas = require("./datos.js");
const catalogo = require("./catalogo.js");
const {
    comboRegaloBruta, comboRegalo, productoEstrellaPorCiudad, primerClienteUnico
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

probarCombos();
probarFrecuencias();
console.log("Pruebas correctas.");
