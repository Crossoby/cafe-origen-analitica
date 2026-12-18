function ValorVenta(venta) {
    return venta.cantidad * venta.precio;
}

function TotalVendido(ventas, contador) {
    let total = 0;
    for (const venta of ventas) {
        if (contador) contador.operaciones++;
        total += ValorVenta(venta);
    }
    return total;
}

function primeraVenta(ventas, contador) {
    if (contador) contador.operaciones++;
    return ventas[0] ?? null;
}

function unidadesVendidas(ventas) {
    let i = 0;
    for (const venta of ventas)
        i += venta.cantidad
    return i
}


function ventaMayor(ventas, contador) {
    let mayor = null;
    let valorMayor = 0;

    for (const venta of ventas) {
        if (contador) contador.operaciones++;
        const valorActual = ValorVenta(venta);

        if (contador) contador.operaciones++;
        const esPrimera = mayor === null;
        if (!esPrimera && contador) contador.operaciones++;

        if (esPrimera || valorActual > valorMayor) {
            mayor = venta;
            valorMayor = valorActual;
        }
    }

    return mayor;
}

function ticketPromedio(ventas) {
    let TotalVentas = 0
    for (const venta of ventas)
        if (venta.cantidad > 0)
            TotalVentas += 1
    if (TotalVentas === 0) {
        return 0
    }
    return TotalVendido(ventas) / TotalVentas

}


function ventasDeCiudad(ventas, ciudad) {
    let arr = [];
    const buscada = ciudad.trim().toLowerCase();

    for (const venta of ventas) {
        if ((venta.ciudad.trim().toLowerCase()) == buscada) {
            arr.push(venta);
        }
    }
    return TotalVendido(arr);
}

function TotalVendidoM(ventas, contador) {
    return ventas.reduce((acumulado, venta) => {
        if (contador) contador.operaciones++;
        return acumulado + ValorVenta(venta);
    }, 0);
}

function UnidadesVendidasM(ventas) {
    return ventas.reduce((acumulado, venta) => acumulado + venta.cantidad, 0)
}

function ventasDeCiudadM(ventas, ciudad, contador) {
    const buscada = ciudad.trim().toLowerCase();
    const ventasFiltradas = ventas.filter((venta) => {
        if (contador) {
            contador.operaciones++; // Visita
            contador.operaciones++; // Comparación de ciudades
        }
        return venta.ciudad.trim().toLowerCase() === buscada;
    });
    return TotalVendidoM(ventasFiltradas, contador);
}

function totalPorCiudad(ventas, contador) {
    return {
        "Medellín": ventasDeCiudadM(ventas, "Medellín", contador),
        "Cali": ventasDeCiudadM(ventas, "Cali", contador),
        "Bogotá": ventasDeCiudadM(ventas, "Bogotá", contador),
        "Pereira": ventasDeCiudadM(ventas, "Pereira", contador)
    };
}

function unidadesPorProducto(ventas) {
    const totales = {};
    for (const venta of ventas) {
        const producto = venta.producto;
        if (!Object.hasOwn(totales, producto)) {
            totales[producto] = 0;
        }
        totales[producto] += venta.cantidad;
    }
    return totales;
}

function topProductosPorValor(ventas, k) {
    const totales = {};
    for (const venta of ventas) {
        const producto = venta.producto;
        if (!Object.hasOwn(totales, producto)) {
            totales[producto] = 0;
        }
        totales[producto] += ValorVenta(venta);
    }
    const productos = Object.entries(totales).map(([producto, valor]) => ({
        producto,
        valor
    }));
    return [...productos]
        .sort((a, b) => b.valor - a.valor)
        .slice(0, k);
}

function ventasDelDia(ventas, fecha) {
    return ventas.filter((venta) => venta.fecha === fecha);
}

function clientesRecurrentes(ventas) {
    const recurrentes = [];

    for (let i = 0; i < ventas.length; i++) {
        const cliente = ventas[i].cliente;
        for (let j = i + 1; j < ventas.length; j++) {
            if (cliente === ventas[j].cliente && !recurrentes.includes(cliente)) {
                recurrentes.push(cliente);
            }
        }
    }

    return recurrentes;
}

function totalCiudadCadena(ventas, ciudad) {
    const buscada = ciudad.trim().toLowerCase();

    return ventas
        .map((venta) => ({ ...venta, ciudad: venta.ciudad.trim().toLowerCase() }))
        .filter((venta) => venta.ciudad === buscada)
        .map(ValorVenta)
        .reduce((total, valor) => total + valor, 0);
}

function totalCiudadUnaPasada(ventas, ciudad) {
    const buscada = ciudad.trim().toLowerCase();
    let total = 0;

    for (const venta of ventas) {
        if (venta.ciudad.trim().toLowerCase() === buscada) {
            total += ValorVenta(venta);
        }
    }

    return total;
}

function clientesRecurrentesSet(ventas) {
    const vistos = new Set();
    const recurrentes = new Set();

    for (const { cliente } of ventas) {
        if (vistos.has(cliente)) {
            recurrentes.add(cliente);
        } else {
            vistos.add(cliente);
        }
    }

    return [...recurrentes];
}

function comprasPorCliente(ventas) {
    const compras = new Map();

    for (const { cliente } of ventas) {
        const cantidad = compras.has(cliente) ? compras.get(cliente) : 0;
        compras.set(cliente, cantidad + 1);
    }

    return compras;
}

function clientesRecurrentesMap(ventas, compras = comprasPorCliente(ventas)) {
    const recurrentes = [];

    for (const [cliente, cantidad] of compras) {
        if (cantidad > 1) {
            recurrentes.push(cliente);
        }
    }

    return recurrentes;
}

function comboRegaloBruta(catalogo, valor) {
    for (let i = 0; i < catalogo.length; i++) {
        for (let j = i + 1; j < catalogo.length; j++) {
            if (catalogo[i].precio + catalogo[j].precio === valor) {
                return [catalogo[i], catalogo[j]];
            }
        }
    }

    return null;
}

function comboRegalo(catalogo, valor) {
    const vistos = new Map();

    for (const producto of catalogo) {
        const complemento = valor - producto.precio;
        if (vistos.has(complemento)) {
            return [vistos.get(complemento), producto];
        }
        vistos.set(producto.precio, producto);
    }

    return null;
}

function productoEstrellaPorCiudad(ventas) {
    const ciudades = new Map();

    for (const venta of ventas) {
        const ciudad = venta.ciudad.trim().toLowerCase();
        if (!ciudades.has(ciudad)) {
            ciudades.set(ciudad, new Map());
        }

        const productos = ciudades.get(ciudad);
        const cantidad = productos.get(venta.producto) ?? 0;
        productos.set(venta.producto, cantidad + 1);
    }

    const estrellas = {};
    for (const [ciudad, productos] of ciudades) {
        const nombre = ciudad.charAt(0).toUpperCase() + ciudad.slice(1);
        let mayor = 0;

        for (const [producto, cantidad] of productos) {
            if (cantidad > mayor) {
                estrellas[nombre] = producto;
                mayor = cantidad;
            }
        }
    }

    return estrellas;
}

function primerClienteUnico(ventas, compras = comprasPorCliente(ventas)) {
    for (const { cliente } of ventas) {
        if (compras.get(cliente) === 1) {
            return cliente;
        }
    }

    return null;
}

function mejorSemanaBruta(dias, k) {
    if (!Number.isInteger(k) || k < 1 || k > dias.length) return null;

    let mejor = null;
    for (let inicio = 0; inicio <= dias.length - k; inicio++) {
        let total = 0;
        for (let i = inicio; i < inicio + k; i++) {
            total += dias[i];
        }
        if (mejor === null || total > mejor.total) {
            mejor = { inicio: inicio + 1, total };
        }
    }

    return mejor;
}

function mejorSemana(dias, k) {
    if (!Number.isInteger(k) || k < 1 || k > dias.length) return null;

    let total = 0;
    for (let i = 0; i < k; i++) {
        total += dias[i];
    }

    let mejor = { inicio: 1, total };
    for (let i = k; i < dias.length; i++) {
        total += dias[i] - dias[i - k];
        if (total > mejor.total) {
            mejor = { inicio: i - k + 2, total };
        }
    }

    return mejor;
}

function parMasCercano(precios, presupuesto) {
    const ordenados = [...precios].sort((a, b) => a.precio - b.precio);
    let izquierda = 0;
    let derecha = ordenados.length - 1;
    let mejor = null;
    let mejorSuma = -Infinity;

    while (izquierda < derecha) {
        const menor = ordenados[izquierda];
        const mayor = ordenados[derecha];
        const suma = menor.precio + mayor.precio;

        if (suma > presupuesto) {
            derecha--;
        } else {
            if (suma > mejorSuma) {
                mejor = [menor, mayor];
                mejorSuma = suma;
            }
            if (suma === presupuesto) break;
            izquierda++;
        }
    }

    return mejor;
}

function totalesSeptiembre(ventas) {
    const dias = Array(30).fill(0);

    for (const venta of ventas) {
        const dia = Number(venta.fecha.slice(-2));
        dias[dia - 1] += ValorVenta(venta);
    }

    return dias;
}

module.exports = {
    ValorVenta,
    TotalVendido,
    primeraVenta,
    unidadesVendidas,
    ventaMayor,
    ticketPromedio,
    ventasDeCiudad,
    TotalVendidoM,
    UnidadesVendidasM,
    ventasDeCiudadM,
    totalPorCiudad,
    unidadesPorProducto,
    topProductosPorValor,
    ventasDelDia,
    clientesRecurrentes,
    totalCiudadCadena,
    totalCiudadUnaPasada,
    totalCiudad: totalCiudadUnaPasada,
    clientesRecurrentesSet,
    comprasPorCliente,
    clientesRecurrentesMap,
    comboRegaloBruta,
    comboRegalo,
    productoEstrellaPorCiudad,
    primerClienteUnico,
    mejorSemanaBruta,
    mejorSemana,
    parMasCercano,
    totalesSeptiembre
};
