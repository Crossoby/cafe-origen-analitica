const productos = [
    { nombre: "Origen Huila 500 g", precio: 42000 },
    { nombre: "Origen Nariño 250 g", precio: 26000 },
    { nombre: "Prensa francesa", precio: 95000 },
    { nombre: "Origen Sierra 500 g", precio: 45000 },
    { nombre: "Molino manual", precio: 120000 }
];

const ciudades = ["Medellín", "Bogotá", "Cali", "Pereira"];

function numeroAlAzar(limite) {
    return Math.floor(Math.random() * limite) + 1;
}

function generarVentas(n) {
    if (!Number.isInteger(n) || n < 0) {
        throw new RangeError("El número de ventas debe ser un entero mayor o igual a cero");
    }

    const ventas = [];
    const clientes = Math.max(1, Math.floor(n / 3));

    for (let id = 1; id <= n; id++) {
        const producto = productos[numeroAlAzar(productos.length) - 1];
        const cliente = numeroAlAzar(clientes);
        const dia = numeroAlAzar(30);

        ventas.push({
            id,
            fecha: "2026-09-" + String(dia).padStart(2, "0"),
            cliente: "C" + String(cliente).padStart(2, "0"),
            producto: producto.nombre,
            ciudad: ciudades[numeroAlAzar(ciudades.length) - 1],
            cantidad: numeroAlAzar(5),
            precio: producto.precio
        });
    }

    return ventas;
}

module.exports = { generarVentas };
