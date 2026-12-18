# Café Origen v1.0 · Informe de rendimiento

## Comparación del reporte completo

Con 100.000 ventas, el comando `node src/reporte.js 100000` mostró las diez secciones en **0,217 segundos** de mediana. El límite de la prueba es de cinco segundos.

| Ventas | Reporte v0.1, 4 secciones | Reporte v1.0, 10 secciones | Comando v1.0 con generación y arranque |
| ---: | ---: | ---: | ---: |
| 10.000 | 31,07 ms | 41,66 ms | 125,10 ms |
| 100.000 | 74,83 ms | 113,16 ms | 217,05 ms |

Las dos primeras columnas de tiempos usan el mismo historial por tamaño. Para probar la [v0.1](https://github.com/Crossoby/cafe-origen-analitica/commit/12f29e0f997125d2e4ac22a26c508ec959ae40c2), se sustituyeron las 12 ventas en memoria antes de cargar el reporte original. Para la v1.0 se pasó el mismo arreglo a `mostrarReporte`. Se midió desde la carga del módulo hasta la última salida en consola, con los datos ya preparados. Las primeras cuatro secciones dieron resultados idénticos en ambas versiones.

La última columna mide por separado el proceso completo desde la terminal, con datos nuevos en cada ejecución. Cada cifra es la mediana de cinco ejecuciones en procesos independientes con Node.js v26.13.0 y salida capturada. Los tiempos dependen del equipo.

### Dónde se ganó tiempo

La v1.0 tarda más en total porque entrega seis análisis adicionales. El reporte de recurrentes se incorporó en la v0.2, por eso la comparación de esa función se hace aparte. Con las mismas 100.000 ventas, la original tardó 57,671 segundos, el Set tardó 25,598 ms y el Map tardó 9,938 ms. La [bitácora](bitacora.md) incluye los tres tamaños de prueba.

El reporte final cuenta las compras una sola vez y comparte el Map entre recurrentes y cupón. Las versiones por fuerza bruta se mantienen para comparar resultados. Ninguna se ejecuta al lanzar el reporte.

## Complejidades de la v1.0

Se usan n ventas, c clientes distintos, p productos distintos vendidos, q productos en el catálogo y d días. Los costos de Set y Map son promedios. El espacio incluye los resultados y excluye las entradas.

| Función | Tiempo | Espacio | Justificación |
| --- | --- | --- | --- |
| `clientesRecurrentesSet` | O(n) | O(c) | Registra los clientes vistos y los que vuelven a comprar en dos conjuntos. |
| `comprasPorCliente` | O(n) | O(c) | Actualiza un contador por venta. |
| `clientesRecurrentesMap` | O(n) o bien O(c) con el conteo listo | O(c) | Revisa los contadores y guarda los códigos que superan una compra. |
| `comboRegaloBruta` | O(q²) | O(1) | Prueba pares de posiciones distintas. Solo se usa en pruebas. |
| `comboRegalo` | O(q) | O(q) | Busca el complemento de cada precio entre los ya vistos. |
| `productoEstrellaPorCiudad` | O(n) | O(n) | Cuenta las ventas y recorre a lo sumo n pares distintos de ciudad y producto. |
| `primerClienteUnico` | O(n) | O(c) o bien O(1) extra con el conteo listo | Busca en el orden de venta el primer código con frecuencia uno. |
| `mejorSemanaBruta` | O((d − k + 1) × k) | O(1) | Vuelve a sumar cada bloque de k días. Solo se usa para comparar. |
| `mejorSemana` | O(d) | O(1) | Reutiliza la suma anterior al desplazar la ventana. |
| `parMasCercano` | O(q log q) | O(q) | Ordena una copia. Los punteros recorren como máximo q − 1 pares. |
| `totalesSeptiembre` | O(n) | O(1) | Acumula cada venta en uno de los 30 días fijos de septiembre. |
| `mostrarPar` | O(1) | O(1) | Imprime como máximo dos productos y su suma. |
| `mostrarReporte` | O(n + p log p + q log q) | O(n + p + q) | Combina recorridos, ordena el ranking y el catálogo, y limita la salida de recurrentes a diez filas. |

### Proyección de la versión final

Con el catálogo y las ciudades fijos, el reporte crece de forma lineal con el historial. Tomando los 113,16 ms de 100.000 ventas y multiplicando por diez, un millón de ventas daría **1,13 s** de cálculo y presentación. Con el arranque y la generación, el mismo cálculo da **2,17 s**. Son estimaciones orientativas. Las pausas por memoria y el costo fijo de iniciar Node.js pueden cambiar la proporción.

## Referencia del día 2 · v0.2

Los resultados siguientes corresponden al diagnóstico previo a la optimización. La proyección de la función original de clientes recurrentes solo se aplica a esa versión.

El reporte de clientes recurrentes es el primero que conviene mejorar. Con 10.000 ventas tardó **302,35 ms**. El reporte de las cuatro ciudades, el siguiente más lento entre los reportes del negocio, tardó **1,87 ms**. La diferencia se explica por la cantidad de pares de ventas que se revisan para encontrar clientes repetidos.

### Mediciones con 10.000 ventas

Ejecuté `node src/medir.js --informe` con Node.js v26.13.0. Cada función tuvo una ejecución de calentamiento y cinco cronometradas con `performance.now()`. La tabla muestra la mediana en milisegundos. Los reportes usaron el mismo historial, con Medellín para la consulta de ciudad, el 1 de septiembre de 2026 para la fecha y tres puestos para el ranking. La generación de datos se midió por separado.

- **n** es la cantidad de ventas, **m** las coincidencias de un filtro y **p** los productos distintos. Tanto m como p pueden llegar a n.
- El espacio incluye el resultado y los datos temporales, sin contar la entrada. Se asume que los campos tienen tamaño acotado y que consultar una clave del diccionario cuesta O(1) en promedio.
- Las mediciones muy cortas incluyen el costo de usar el reloj. Para la primera venta es más útil el conteo de una sola lectura que el tiempo exacto.

| Función | Qué hace | Tiempo | Espacio | Justificación | Mediana (ms) |
| --- | --- | --- | --- | --- | ---: |
| `ValorVenta` | Calcula el valor de una venta | O(1) | O(1) | Multiplica cantidad por precio. | 0,0009 |
| `primeraVenta` | Consulta la primera venta | O(1) | O(1) | Lee la posición 0 una vez. | 0,0005 |
| `TotalVendido` | Suma los valores con un ciclo | O(n) | O(1) | Una visita por venta y un acumulador. | 0,3495 |
| `TotalVendidoM` | Suma los valores con reduce | O(n) | O(1) | Reduce las n ventas a un número. | 0,1631 |
| `unidadesVendidas` | Suma las cantidades con un ciclo | O(n) | O(1) | Acumula una cantidad por venta. | 0,1996 |
| `UnidadesVendidasM` | Suma las cantidades con reduce | O(n) | O(1) | Una pasada sin copiar registros. | 0,1327 |
| `ventaMayor` | Busca la venta de mayor valor | O(n) | O(1) | Conserva solo el máximo y su registro. Hace 29.999 operaciones con 10.000 ventas. | 0,2930 |
| `ticketPromedio` | Calcula el promedio por venta válida | O(n) | O(1) | Cuenta cantidades positivas y suma los valores en otra pasada. Dos pasadas siguen siendo lineales. | 0,3705 |
| `ventasDeCiudad` | Suma las ventas de una ciudad | O(n) | O(m + 1) | Recorre n ventas, guarda m coincidencias y las suma. | 0,6366 |
| `ventasDeCiudadM` | Calcula el mismo total con métodos | O(n) | O(m + 1) | Filtra n ventas y reduce las m elegidas. | 0,4838 |
| `ventasDelDia` | Busca ventas de una fecha | O(n) | O(m + 1) | Compara n fechas y devuelve m referencias. | 0,1726 |
| `totalPorCiudad` | Devuelve cuatro totales | O(n) | O(n) | Aplica cuatro filtros y suma sus resultados. Con estos datos hace 90.000 operaciones. Un filtro podría guardar las n ventas. | 1,8740 |
| `unidadesPorProducto` | Agrupa cantidades por producto | O(n) | O(p) | Actualiza una clave del diccionario por venta y conserva p claves. | 0,6522 |
| `topProductosPorValor` | Obtiene los tres productos con mayor facturación | O(n + p log p) | O(p) | Agrupa n ventas, crea una lista de p productos y ordena una copia antes de tomar los tres primeros. | 0,6465 |
| `totalCiudadCadena` | Suma por ciudad en cuatro pasos | O(n) | O(n) | Los dos `map` y el filtro crean tres arreglos. Hace 2n + 2m visitas. | 1,0657 |
| `totalCiudadUnaPasada` | Suma por ciudad con un ciclo | O(n) | O(1) | Normaliza, compara y acumula en el ciclo. Se exporta también como `totalCiudad`. | 0,4858 |
| `clientesRecurrentes` | Identifica a quienes volvieron a comprar | O(n²) en pares, O(n³) en el peor caso | O(n) | Compara 49.995.000 pares para 10.000 ventas. Si los clientes coinciden, `includes` puede recorrer una lista de tamaño proporcional a n. | 302,3492 |
| `pesos` | Formatea un importe en COP | O(1) | O(1) | Formatea un solo número de tamaño acotado. | 0,0229 |
| `resumen` | Prepara cuatro indicadores | O(n) | O(1) | Combina un número fijo de recorridos y devuelve tres importes y una cantidad. | 0,4562 |
| `generarVentas` | Crea el historial de prueba | O(n) | O(n) | Construye n registros a partir de listas fijas. | 2,3772 |

### Proyección

Pasar de 10.000 a 1.000.000 de ventas multiplica la entrada por 100. Mantengo las cuatro ciudades, los cinco productos y una distribución de compras similar a la del generador. Para una consulta constante uso el mismo tiempo. Para una lineal multiplico por 100. El ranking también sigue ese factor con el catálogo fijo. Si crece el catálogo, hay que considerar el costo de ordenar los p productos.

| Función | Factor usado | Tiempo estimado para 1.000.000 de ventas |
| --- | ---: | ---: |
| `ValorVenta` | 1 | 0,0009 ms |
| `primeraVenta` | 1 | 0,0005 ms |
| `TotalVendido` | 100 | 34,95 ms |
| `TotalVendidoM` | 100 | 16,31 ms |
| `unidadesVendidas` | 100 | 19,96 ms |
| `UnidadesVendidasM` | 100 | 13,27 ms |
| `ventaMayor` | 100 | 29,30 ms |
| `ticketPromedio` | 100 | 37,05 ms |
| `ventasDeCiudad` | 100 | 63,66 ms |
| `ventasDeCiudadM` | 100 | 48,38 ms |
| `ventasDelDia` | 100 | 17,26 ms |
| `totalPorCiudad` | 100 | 187,40 ms |
| `unidadesPorProducto` | 100 | 65,22 ms |
| `topProductosPorValor` | 100 | 64,65 ms |
| `totalCiudadCadena` | 100 | 106,57 ms |
| `totalCiudadUnaPasada` | 100 | 48,58 ms |
| `clientesRecurrentes` | 10.000 | 50 min 23 s |
| `pesos` | 1 | 0,0229 ms |
| `resumen` | 100 | 45,62 ms |
| `generarVentas` | 100 | 237,72 ms |

Para `clientesRecurrentes`, la proyección cuadrática desde 10.000 ventas es 302,3492 ms × 100². Hay una referencia más cercana al volumen esperado. La prueba real de 100.000 ventas tardó 51,493 s, lo que da **85 min 49 s** al multiplicar por 10². Para planear el trabajo usaría esta última cifra y dejaría margen. Una mayor concentración de compras en pocos clientes puede aumentar el costo de `includes`. Ninguna de las dos estimaciones garantiza un tiempo máximo.

### Riesgos

El orden considera primero cómo crece el trabajo, después la memoria adicional y finalmente los tiempos observados.

1. **Clientes recurrentes.** Los pares crecen de forma cuadrática. Si un cliente compra muchas veces y está al final de una lista larga de recurrentes, buscarlo en cada coincidencia puede llevar el costo a O(n³).
2. **Agrupaciones y filtros por ciudad o fecha.** `totalPorCiudad` revisa cuatro veces el historial y genera listas filtradas. `totalCiudadCadena` copia incluso los registros que luego descarta. `ventasDeCiudad`, `ventasDeCiudadM` y `ventasDelDia` guardan las coincidencias.
3. **Ranking y unidades por producto.** Con cinco productos la memoria del diccionario es pequeña. Si cada venta correspondiera a un producto distinto, ordenar el ranking costaría O(n log n) y ambos reportes guardarían n claves.
4. **Totales, unidades, máximo, promedio, resumen y ciudad en una pasada.** Recorren las ventas un número fijo de veces y guardan pocos valores. Entre las dos versiones nuevas para una ciudad, la de una pasada usa menos memoria y tardó menos en la prueba.
5. **Primera venta, valor individual y formato de moneda.** Solo procesan un registro o un importe por llamada.

El generador es una herramienta de prueba. Reserva memoria para todo el historial antes de iniciar las mediciones de los reportes.

### Plan de optimización del día 2

En `clientesRecurrentes` se repiten dos preguntas para el mismo cliente. ¿Aparece en otra venta? ¿Ya quedó registrado como recurrente?

La idea para la siguiente versión es guardar cuántas compras tiene cada código de cliente en un diccionario que conserve el orden de aparición. Al terminar, se listarían una sola vez los códigos con dos o más compras. Así se mantendría el orden del reporte actual sin comparar cada par ni buscar en la lista de resultados.

Antes de cambiar el motor conviene comparar ambos resultados con las 12 ventas originales, un historial sin repetidos y otro en el que un solo cliente compre muchas veces. La v0.2 conserva el algoritmo medido.
