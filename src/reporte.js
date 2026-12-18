const ventasDiaUno = require("./datos.js");
const ventasDiarias = require("./ventasDiarias.js");
const catalogo = require("./catalogo.js");
const { generarVentas } = require("./generador.js");
const {
    TotalVendidoM, UnidadesVendidasM, ticketPromedio, ventaMayor, ValorVenta,
    totalPorCiudad, unidadesPorProducto, topProductosPorValor, ventasDelDia,
    comprasPorCliente, clientesRecurrentesMap, productoEstrellaPorCiudad,
    comboRegalo, primerClienteUnico, mejorSemana, parMasCercano, totalesSeptiembre
} = require("./analitica.js");

function pesos(valor) {
    return valor.toLocaleString("es-CO", {
        style: "currency",
        currency: "COP",
        minimumFractionDigits: 0,
        maximumFractionDigits: 2
    });
}

function resumen(registros) {
    const mayor = ventaMayor(registros);
    return {
        "Total vendido": pesos(TotalVendidoM(registros)),
        "Unidades": UnidadesVendidasM(registros),
        "Ticket promedio": pesos(ticketPromedio(registros)),
        "Venta de mayor valor": pesos(mayor ? ValorVenta(mayor) : 0)
    };
}

function mostrarReporte(ventas, datosGenerados) {
    const primerDia = "2026-09-01";
    const septimoDia = "2026-09-07";

    console.log("Café Origen v1.0 |", ventas.length, "ventas");
    console.log("\n1. Resumen general");
    console.table({
        "Todas las fechas": resumen(ventas),
        [primerDia]: resumen(ventasDelDia(ventas, primerDia)),
        [septimoDia]: resumen(ventasDelDia(ventas, septimoDia))
    });

    console.log("\n2. Ventas por ciudad");
    console.table(Object.entries(totalPorCiudad(ventas)).map(([ciudad, total]) => ({
        Ciudad: ciudad,
        "Total vendido": pesos(total)
    })));

    console.log("\n3. Unidades por producto");
    console.table(Object.entries(unidadesPorProducto(ventas)).map(([producto, unidades]) => ({
        Producto: producto,
        Unidades: unidades
    })));

    console.log("\n4. Top 3 de productos por valor");
    console.table(topProductosPorValor(ventas, 3).map(({ producto, valor }, indice) => ({
        Puesto: indice + 1,
        Producto: producto,
        "Total vendido": pesos(valor)
    })));

    console.log("\n5. Clientes recurrentes");
    const compras = comprasPorCliente(ventas);
    const recurrentes = clientesRecurrentesMap(ventas, compras);
    console.log("Total de clientes recurrentes:", recurrentes.length);
    console.table(recurrentes.slice(0, 10).map((cliente) => ({
        Cliente: cliente,
        Compras: compras.get(cliente)
    })));
    if (recurrentes.length > 10) console.log("Se muestran los primeros 10.");

    console.log("\n6. Producto estrella por ciudad");
    console.table(Object.entries(productoEstrellaPorCiudad(ventas)).map(([ciudad, producto]) => ({
        Ciudad: ciudad,
        Producto: producto
    })));

    console.log("\n7. Combo de regalo de $87.000");
    mostrarPar(comboRegalo(catalogo, 87000));

    console.log("\n8. Cliente para el cupón");
    console.log(primerClienteUnico(ventas, compras) ?? "Ningún cliente con una sola compra.");

    console.log("\n9. Mejor semana de septiembre");
    const dias = datosGenerados
        ? totalesSeptiembre(ventas)
        : ventasDiarias.map((miles) => miles * 1000);
    console.log(datosGenerados ? "Ventas generadas" : "Serie mensual del minirreto 11");
    const semana = mejorSemana(dias, 7);
    console.log("Del", semana.inicio, "al", semana.inicio + 6, "por", pesos(semana.total));

    console.log("\n10. Dos productos con un presupuesto de $100.000");
    mostrarPar(parMasCercano(catalogo, 100000));
}

function mostrarPar(par) {
    if (!par) {
        console.log("No hay una combinación disponible.");
        return;
    }

    const [primero, segundo] = par;
    console.log(primero.nombre, "+", segundo.nombre, "=", pesos(primero.precio + segundo.precio));
}

if (require.main === module) {
    const argumento = process.argv[2];
    if (argumento === undefined) {
        mostrarReporte(ventasDiaUno, false);
    } else if (/^\d+$/.test(argumento) && Number.isSafeInteger(Number(argumento))) {
        mostrarReporte(generarVentas(Number(argumento)), true);
    } else {
        console.error("Indica una cantidad entera de ventas mayor o igual a cero.");
        process.exitCode = 1;
    }
}

module.exports = { pesos, resumen, mostrarReporte };
