# Bitácora de Análisis - Café Origen v1.0

## 1. Diccionario de datos (Minirreto 1)

| Propiedad | Tipo de dato | Significado |
| :--- | :--- | :--- |
| `id` | Number | Identificador del 1 al 12 |
| `fecha` | String | Fecha de la venta en formato Año, Mes, Día |
| `cliente` | String | Código del cliente que compró |
| `producto` | String | Nombre del producto que se compró |
| `ciudad` | String | Ciudad de la venta o del cliente |
| `cantidad` | Number | Cantidad vendida del producto |
| `precio` | Number | Precio del producto por unidad |

---

## 2. Casos borde detectados en los datos (Minirreto 1)

### Hallazgo 1:
- **Descripción**: Ciudades con espacios y minúsculas
- **¿Cómo se debe tratar en el análisis?**: Normalizar antes de hacer la comparación

### Hallazgo 2:
- **Descripción**: Cantidad errónea en la venta con id: 8
- **¿Cómo se debe tratar en el análisis?**: No cuenta en el registro

---

## 3. Patrones con ciclos manuales (Minirreto 2)

- **`totalVendido(ventas)`**:
  - *Patrón usado (contador, acumulador, filtro, extremo)*: Acumulador
- **`totalUnidades(ventas)`**:
  - *Patrón usado*: Acumulador
- **`ventaMayorValor(ventas)`**:
  - *Patrón usado*: Búsqueda de extremo (máximo)
- **`ventasDeCiudad(ventas, ciudad)`**:
  - *Patrón usado*: Filtro manual con normalización de texto (`.trim().toLowerCase()`) + acumulador
- **`promedioPorVenta(ventas)`**:
  - *Patrón usado*: Acumulador + Contador combinados

### Plan en pseudocódigo (paso 1)

**`totalVendido(ventas)`**

```
FUNCIÓN totalVendido(ventas)
    total ← 0                               // valor inicial
    PARA CADA venta EN ventas               // qué recorro
        total ← total + valorVenta(venta)   // qué acumulo
    DEVOLVER total
```

**`totalUnidades(ventas)`**

```
FUNCIÓN totalUnidades(ventas)
    total ← 0                            // valor inicial
    PARA CADA venta EN ventas            // qué recorro
        total ← total + venta.cantidad   // qué acumulo
    DEVOLVER total
```

**`ventaMayorValor(ventas)`**

```
FUNCIÓN ventaMayorValor(ventas)
    mayorVenta ← nulo                                      // valor inicial (la venta más alta)
    mayorValor ← nulo                                      // valor inicial (su valor)
    PARA CADA venta EN ventas                              // qué recorro
        valorActual ← valorVenta(venta)
        SI mayorVenta es nulo O valorActual > mayorValor   // condición
            mayorValor ← valorActual                       // qué acumulo: el valor más alto hasta ahora
            mayorVenta ← venta                             // y su registro completo
    DEVOLVER mayorVenta
```

**`ventasDeCiudad(ventas, ciudad)`**

```
FUNCIÓN ventasDeCiudad(ventas, ciudad)
    buscada ← normalizar(ciudad)                // normalizar = .trim().toLowerCase()
    arr ← lista vacía                           // valor inicial
    PARA CADA venta EN ventas                   // qué recorro
        SI normalizar(venta.ciudad) = buscada   // condición
            agregar venta a arr                 // qué acumulo
    DEVOLVER totalVendido(arr)
```

**`promedioPorVenta(ventas)`**

```
FUNCIÓN promedioPorVenta(ventas)
    numeroVentas ← 0                          // valor inicial
    PARA CADA venta EN ventas                 // qué recorro
        SI venta.cantidad > 0                 // condición
            numeroVentas ← numeroVentas + 1   // qué acumulo: cuántas ventas válidas hay
    SI numeroVentas = 0
        DEVOLVER 0
    DEVOLVER totalVendido(ventas) / numeroVentas
```

### Pruebas con tres entradas (paso 6)

Un solo elemento: la venta con `id: 1`. En `ventasDeCiudad` se buscó `"Medellín"`.

| Función | Arreglo completo (`ventas`) | Un solo elemento (`[ventas[0]]`) | Arreglo vacío (`[]`) |
| :--- | :--- | :--- | :--- |
| `totalVendido` | 985000 | 84000 | 0 |
| `totalUnidades` | 21 | 2 | 0 |
| `ventaMayorValor` | registro con `id: 10` | registro con `id: 1` | `null` |
| `ventasDeCiudad` | 356000 | 84000 | 0 |
| `promedioPorVenta` | 89545.45454545454 | 84000 | 0 |

### Tabla de traza (paso 7)

Se verificaron a mano dos resultados con el arreglo completo (`ventas`) y se compararon con los que devuelve el programa.

**Traza 1: `totalVendido(ventas)`**

| `venta.id` | `cantidad` | `precio` | `valorVenta(venta)` | `total` al terminar la vuelta |
| :--- | :--- | :--- | :--- | :--- |
| (inicio) | | | | 0 |
| 1 | 2 | 42000 | 84000 | 84000 |
| 2 | 1 | 26000 | 26000 | 110000 |
| 3 | 1 | 95000 | 95000 | 205000 |
| 4 | 1 | 42000 | 42000 | 247000 |
| 5 | 3 | 45000 | 135000 | 382000 |
| 6 | 2 | 26000 | 52000 | 434000 |
| 7 | 1 | 120000 | 120000 | 554000 |
| 8 | 0 | 42000 | 0 | 554000 |
| 9 | 2 | 45000 | 90000 | 644000 |
| 10 | 4 | 42000 | 168000 | 812000 |
| 11 | 1 | 95000 | 95000 | 907000 |
| 12 | 3 | 26000 | 78000 | 985000 |

- Resultado a mano: **985000**
- Resultado del programa: **985000**
- ¿Coinciden?: Sí

**Traza 2: `ventasDeCiudad(ventas, "Medellín")`**

`buscada` = `"medellín"`

| `venta.id` | `venta.ciudad` | Normalizada (`.trim().toLowerCase()`) | ¿Igual a `buscada`? | `arr` (ids) al terminar la vuelta |
| :--- | :--- | :--- | :--- | :--- |
| (inicio) | | | | [] |
| 1 | Medellín | medellín | Sí | [1] |
| 2 | Bogotá | bogotá | No | [1] |
| 3 | Cali | cali | No | [1] |
| 4 | Medellín | medellín | Sí | [1, 4] |
| 5 | medellín | medellín | Sí | [1, 4, 5] |
| 6 | Bogotá | bogotá | No | [1, 4, 5] |
| 7 | Bogotá | bogotá | No | [1, 4, 5] |
| 8 | Cali | cali | No | [1, 4, 5] |
| 9 | Cali | cali | No | [1, 4, 5] |
| 10 | Pereira | pereira | No | [1, 4, 5] |
| 11 | Medellín | medellín | Sí | [1, 4, 5, 11] |
| 12 | Bogotá | bogotá | No | [1, 4, 5, 11] |

Al terminar el ciclo: `totalVendido(arr)` = 84000 + 42000 + 135000 + 95000 = 356000.

- Resultado a mano: **356000**
- Resultado del programa: **356000**
- ¿Coinciden?: Sí

---

## 4. Del ciclo al método: Preguntas de transformación y agrupación (Minirreto 3)

- **¿Qué filtro? (`.filter`)**: En `ventasDeCiudadM` filtro las ventas que corresponden a la ciudad buscada. Comparo ambos nombres después de quitar los espacios de los extremos y pasarlos a minúsculas.
- **¿Qué transformo? (`.map`)**: En `topProductosPorValor`, convierto cada par `[producto, valor]` del diccionario en un objeto `{ producto, valor }` con `.map()`.
- **¿Qué reduzco / acumulo? (`.reduce`)**: En `TotalVendidoM` sumo el valor de cada venta (cantidad por precio). En `UnidadesVendidasM` sumo las cantidades. Ambos acumuladores empiezan en 0.
- **¿Cómo agrupo en un diccionario?**: Uso el nombre del producto como clave. La primera vez le asigno 0 y luego le sumo la cantidad o el valor de la venta, según el cálculo. Para las ciudades, guardo el total de cada una bajo su nombre.
- **¿Cómo ordeno sin modificar el arreglo original? (`.sort`)**: Con `[...productos]` hago una copia, la ordeno de mayor a menor con `.sort((a, b) => b.valor - a.valor)` y tomo los primeros `k` con `.slice(0, k)`.

---

## 5. Verificación del reporte y pureza de funciones (Minirreto 4)

- **¿Cómo comprobaste que el arreglo `ventas` original no fue modificado?**: Guardé `JSON.stringify(ventas)` antes de ejecutar el reporte. Después volví a ejecutar `JSON.stringify(ventas)` en el mismo proceso y comparé las dos cadenas con `===`. El resultado fue `true`: los registros conservaron su contenido y su orden.
- **Comando para ejecutar el reporte**: `node src/reporte.js`

### Registro de depuración

| Paso | Bogotá aparece dos veces | El ticket promedio da `NaN` |
| --- | --- | --- |
| Síntoma | Una misma ciudad aparece en dos filas del reporte. | El promedio de un día sin ventas aparece como `NaN`. |
| Entrada | Tomé las ventas 2 y 6. En una copia de la venta 6 escribí `" bogotá "` como ciudad. | Filtré las ventas del 7 de septiembre de 2026 con `ventasDelDia(ventas, "2026-09-07")`. El resultado fue `[]`. |
| Hipótesis | Usar el nombre tal como está escrito crea una clave distinta para cada variante. | Al dividir el total vendido por el número de ventas, ambos valores pueden ser cero. |
| Prueba realizada | Agrupé las dos ventas por el texto original e imprimí los totales con `console.log`. Obtuve dos grupos de $26.000 y $52.000. Con `totalPorCiudad`, Bogotá fue el único grupo con ventas y sumó $78.000. | Imprimí el total y el número de ventas del día. Ambos eran 0. La división directa dio `NaN`, mientras que `ticketPromedio([])` devolvió 0. El 1 de septiembre, con ventas de $84.000 y $26.000, el promedio fue $55.000. |
| Causa | Las cadenas difieren en mayúsculas y espacios. JavaScript las trata como claves distintas. | La división `0 / 0` produce `NaN`. |
| Corrección | La versión actual ya usa `.trim().toLowerCase()` en `ventasDeCiudadM` y presenta un solo total bajo la clave `Bogotá`. | La versión actual de `ticketPromedio` ya devuelve 0 cuando el contador de ventas con cantidad positiva es 0. |


---

## Día 2. Análisis de algoritmos

## 6. ¿Cuánto cuesta cada reporte? (Minirreto 5)

### Predicción antes de medir

Si paso de 100 a 1.000 ventas, espero que `TotalVendido`, `ventaMayor` y `totalPorCiudad` hagan unas 10 veces más trabajo. Las tres tienen que revisar todas las ventas. En cambio, `primeraVenta` debería hacer una sola lectura en los dos casos.

Cuento una operación por cada visita a una venta y otra por cada comparación de datos. No cuento la condición de los ciclos ni las operaciones aritméticas.

### Resultado de `node src/medir.js`

| Ventas | TotalVendido | ventaMayor | totalPorCiudad | primeraVenta |
| ---: | ---: | ---: | ---: | ---: |
| 100 | 100 | 299 | 900 | 1 |
| 1.000 | 1.000 | 2.999 | 9.000 | 1 |
| 10.000 | 10.000 | 29.999 | 90.000 | 1 |
| 100.000 | 100.000 | 299.999 | 900.000 | 1 |

### ¿Se cumplió la predicción?

Sí. Al multiplicar por 10 el número de ventas, las tres primeras columnas de operaciones crecieron unas 10 veces. La última se mantuvo en 1.

- **`TotalVendido` — O(n)**. Visita cada venta una vez para acumular su valor.
- **`ventaMayor` — O(n)**. Con al menos una venta hay n visitas y n comprobaciones de si `mayor` es nulo. La primera venta queda como referencia y solo se comparan los otros n − 1 valores. En total son 3n − 1 operaciones.
- **`totalPorCiudad` — O(n)**. Cada uno de los cuatro filtros visita y compara n ventas. Al sumar los grupos con `reduce`, cada venta del generador se visita una vez más porque pertenece a una sola de esas ciudades. En total son 8n + n = 9n.
- **`primeraVenta` — O(1)**. Lee directamente la posición 0 sin recorrer el historial.

---

## 7. El reporte que se volvió lento (Minirreto 6)

### Traza con las primeras cinco ventas

Los clientes en orden son C01, C02, C03, C01 y C04. Cada venta se compara solo con las que están después.

| Venta | Clientes con los que se compara | Comparaciones | Recurrentes al terminar |
| --- | --- | ---: | --- |
| 1 (C01) | C02, C03, C01, C04 | 4 | [C01] |
| 2 (C02) | C03, C01, C04 | 3 | [C01] |
| 3 (C03) | C01, C04 | 2 | [C01] |
| 4 (C01) | C04 | 1 | [C01] |
| 5 (C04) | Ninguno | 0 | [C01] |

En total son 4 + 3 + 2 + 1 = 10 comparaciones entre ventas. Con n ventas son **n × (n − 1) / 2**. Al duplicar el historial, la cantidad de pares crece aproximadamente cuatro veces. Si domina ese trabajo, espero que el tiempo también se multiplique por cuatro.

### Prueba con los datos del día 1

Con las 12 ventas, `clientesRecurrentes(ventas)` devolvió **C01, C02 y C03**. C01 aparece en las ventas 1, 4 y 11, pero se agrega una sola vez. C02 aparece en la 2 y la 7, y C03 en la 3 y la 9.

### Tiempos de ejecución

Usé Node.js v26.13.0 y medí solo la llamada a la función con `console.time` y `console.timeEnd`. Después de una prueba de calentamiento con 2.000 ventas, tomé la mediana de tres pruebas por tamaño. Cada prueba usó datos nuevos del generador.

| Ventas | Pares de ventas | Mediana (ms) | Frente al tamaño anterior |
| ---: | ---: | ---: | ---: |
| 1.000 | 499.500 | 2,983 | — |
| 2.000 | 1.999.000 | 9,175 | 3,08 veces |
| 4.000 | 7.998.000 | 33,016 | 3,60 veces |
| 8.000 | 31.996.000 | 146,078 | 4,42 veces |
| 16.000 | 127.992.000 | 911,570 | 6,24 veces |

De 2.000 a 4.000 y de 4.000 a 8.000 ventas, el tiempo se acercó a cuatro veces el anterior. El último salto fue mayor. Los pares crecen como **O(n²)**, pero los tiempos también dependen de los datos aleatorios, del equipo y de cuánto tenga que buscar `includes`.

### Estimación antes de probar 100.000 ventas

Tomé como base los 911,57 ms de 16.000 ventas y multipliqué por el cuadrado de la proporción entre tamaños.

- 100.000 ventas → 911,57 × (100.000 / 16.000)² ≈ **35,61 segundos**.
- 1.000.000 de ventas → 911,57 × (1.000.000 / 16.000)² ≈ **59 minutos y 21 segundos**.

Como la estimación para 100.000 fue menor a dos minutos, hice la prueba. Tardó **51,493 segundos** y encontró 26.711 clientes recurrentes. Fueron casi 16 segundos más de lo previsto. Al usar esta prueba como nueva referencia, un millón de ventas tomaría unos **85 minutos y 49 segundos** (51,493 × 10² segundos). El millón es una proyección.

### Costo de `includes`

Solo se ejecuta cuando coinciden los clientes del par. Si ya hay muchos recurrentes, puede revisar toda la lista para decidir si agrega uno más. En el peor caso eso eleva el tiempo a **O(n³)**. Por ejemplo, si muchos clientes aparecen dos veces y luego otro cliente concentra la mitad de las ventas, este último queda al final de una lista de tamaño proporcional a n. Sus compras forman una cantidad cuadrática de pares y cada coincidencia busca hasta el final.

### Conclusión para la gerente

Con 100.000 ventas, saber quién volvió a comprar tomó casi un minuto. Cada venta se compara con todas las que le siguen, incluso si ya sabemos que el cliente volvió. Al duplicar las ventas se hacen cerca de cuatro veces más comparaciones. Antes de abrir el nuevo canal conviene guardar qué clientes ya compraron para evitar esas búsquedas repetidas.

---

## 8. Tiempo, memoria y cadenas de métodos (Minirreto 7)

### ¿Dan el mismo resultado?

Probé las dos funciones con el mismo arreglo de 10.000 ventas y la ciudad "Medellín". Las dos devolvieron **$485.475.000**. Al generar otro historial cambia el monto. Lo que debe mantenerse es que los dos resultados sean iguales. Con las ventas del día 1, buscar "  MEDELLÍN  " también dio $356.000 en ambos casos.

| Función | Recorridos | Arreglos intermedios | Tiempo | Espacio adicional |
| --- | --- | ---: | --- | --- |
| `totalCiudadCadena` | 2 de n ventas y 2 de m coincidencias | 3 | O(n) | O(n) |
| `totalCiudadUnaPasada` | 1 de n ventas | 0 | O(n) | O(1) |

El primer `map` normaliza las ciudades en una copia de los registros. El `filter` deja las m ventas de la ciudad y el segundo `map` obtiene sus valores. El `reduce` solo suma. Son 2n + 2m visitas. Si todas las ventas corresponden a Medellín, se hacen 4n visitas. **O(4n) se simplifica a O(n)** porque 4 es una constante. Al duplicar los datos también se duplica el trabajo en ese caso.

### ¿Dónde se usa memoria?

Cuento la memoria adicional, incluido el resultado, sin contar el arreglo de entrada. Los campos de cada venta tienen tamaño acotado.

| Funciones | Espacio | ¿Qué se guarda? |
| --- | --- | --- |
| `ValorVenta`, `primeraVenta`, `ventaMayor` | O(1) | Un valor o la referencia a una venta. |
| `TotalVendido`, `TotalVendidoM`, `unidadesVendidas`, `UnidadesVendidasM`, `ticketPromedio`, `totalCiudadUnaPasada` | O(1) | Totales, contadores y la ciudad buscada cuando aplica. |
| `ventasDeCiudad`, `ventasDeCiudadM`, `ventasDelDia` | O(n) en el peor caso | Una lista que puede contener todas las ventas. |
| `totalPorCiudad` | O(n) en el peor caso | El resultado tiene cuatro claves fijas, pero cada llamada a `ventasDeCiudadM` crea una lista filtrada. |
| `unidadesPorProducto`, `topProductosPorValor` | O(p) | Una clave por producto distinto. El ranking además crea listas de esos p productos y ordena una copia. Si todos son distintos, p = n. |
| `clientesRecurrentes` | O(n) en el peor caso | Hasta la mitad de las ventas pueden corresponder a clientes distintos que compraron dos veces. |
| `totalCiudadCadena`, `generarVentas` | O(n) | La cadena copia los registros y el generador construye las n ventas. |

### Decisión

Para consultar una ciudad dejé `totalCiudadUnaPasada` como `totalCiudad`. La cadena separa bien los pasos, pero el ciclo también es fácil de seguir y evita crear tres arreglos. Conservé las dos versiones para poder compararlas y mantuve el cálculo original de las cuatro ciudades en `totalPorCiudad`.

---

## 9. Informe de rendimiento (Minirreto 8)

El [informe de rendimiento](RENDIMIENTO.md) reúne la complejidad, las mediciones y las proyecciones. Para repetir la prueba con 10.000 ventas se usa `node src/medir.js --informe`.

### ¿Qué conviene mejorar primero?

`clientesRecurrentes` tardó 302,35 ms con 10.000 ventas. El reporte de las cuatro ciudades tardó 1,87 ms con el mismo historial. La prioridad es evitar que cada compra se compare con todas las siguientes. El informe propone cómo hacerlo y la función conserva los ciclos anidados de esta versión.

### Revisión simulada (Minirreto 8)

- **Observación:** ¿Lo del millón de ventas lo mediste o es un estimado? A ese ritmo alcanza hasta para ir por otro café, jajaja.
- **Respuesta:** Medí 100.000 ventas en 51,493 segundos. Los 85 minutos y 49 segundos para un millón son una proyección cuadrática. El tiempo real puede variar por el costo de `includes`.

---

## Día 3. Estrategias de resolución

## 10. Clientes recurrentes en tiempo lineal (Minirreto 9)

### 1. Entender

La entrada es un arreglo de ventas. La salida debe incluir una sola vez el código de cada cliente con dos o más compras. Importa cuántas veces aparece el código, no cuántas unidades compró en una venta. La meta es procesar 100.000 ventas en menos de un segundo sin cambiar el historial.

### 2. Probar ejemplos

| Clientes en orden de venta | Recurrentes esperados |
| --- | --- |
| Ninguno | Ninguno |
| C01, C02 | Ninguno |
| C01, C01, C01 | C01 |
| C01, C02, C02, C01 | C01 y C02, en cualquier orden |

### 3. Fuerza bruta

`clientesRecurrentes` compara cada venta con las siguientes. Para 100.000 ventas revisa 4.999.950.000 pares. Esto cuesta O(n²) solo en comparaciones de pares y puede llegar a O(n³) al contar la búsqueda con `includes` del minirreto 6.

### 4. Optimizar

Al leer una venta basta con saber si el cliente ya compró. Para obtener también el número de compras conviene guardar un contador por código.

### 5. Implementar

- `clientesRecurrentesSet` guarda la primera aparición en `vistos`. A partir de la segunda, agrega el código a `recurrentes`, donde no se puede repetir.
- `comprasPorCliente` cuenta las ventas en un `Map`. Luego `clientesRecurrentesMap` toma solo los códigos con más de una compra.

Con c clientes distintos, las dos soluciones usan O(c) de memoria adicional, hasta O(n). A cambio se evitan las búsquedas repetidas. El Set recorre las ventas y el Map además revisa c contadores. Con consultas e inserciones de costo constante en promedio, ambas soluciones toman O(n) en promedio.

### 6. Verificar y medir

Con `node src/comparar.js --completa` se ordenan los resultados para comparar los códigos porque el Set conserva el orden de la segunda compra y el Map el de la primera. Las tres versiones coincidieron en C01, C02 y C03 con los datos del día 1 y en los 1.331 clientes recurrentes de una muestra de 5.000 ventas.

| Ventas | Original (ms) | Set (ms) | Map (ms) |
| ---: | ---: | ---: | ---: |
| 1.000 | 2,377 | 0,146 | 0,063 |
| 10.000 | 260,571 | 1,339 | 0,855 |
| 100.000 | 57.671 | 25,598 | 9,938 |

Las tres versiones recibieron el mismo arreglo para cada tamaño. `console.time` midió solo el cálculo. Ambas versiones nuevas quedaron por debajo de 1.000 ms. Para el reporte elegí el Map porque conserva el orden de la primera compra y permite reutilizar los conteos para el cupón.

---

## 11. Combos de regalo y frecuencias (Minirreto 10)

### Tarjeta de regalo

La tarjeta debe cubrir dos productos distintos y no debe sobrar dinero. `comboRegaloBruta` prueba cada pareja una sola vez. Con p productos puede revisar p × (p − 1) / 2 parejas, así que tarda O(p²) y usa O(1) de espacio adicional.

En `comboRegalo` busco cuánto falta para llegar al valor de la tarjeta. Consulto el Map **antes** de guardar el producto actual para evitar usarlo dos veces.

| Producto | Precio | Faltan para $87.000 | Precios vistos antes de buscar | Resultado |
| --- | ---: | ---: | --- | --- |
| Origen Nariño 250 g | $26.000 | $61.000 | Ninguno | Guardo $26.000 |
| Origen Huila 500 g | $42.000 | $45.000 | $26.000 | Guardo $42.000 |
| Origen Sierra 500 g | $45.000 | $42.000 | $26.000 y $42.000 | Encuentro el Huila y devuelvo los dos productos |

Para $61.000 se pueden llevar Origen Nariño 250 g y una taza de cerámica. Con $40.000 ambas soluciones devuelven `null`. Los dos productos más baratos suman $44.000. Con el Map hago una sola pasada, O(p) en tiempo promedio y O(p) en espacio.

### Producto estrella por ciudad

Cuento apariciones en las ventas, sin sumar unidades. Primero normalizo la ciudad y guardo un Map de productos con su frecuencia por cada ciudad. Después elijo la frecuencia mayor. En un empate conservo el primero que apareció porque recorro el Map en orden de inserción y solo reemplazo al ganador si la frecuencia es estrictamente mayor.

| Ciudad | Producto | Apariciones |
| --- | --- | ---: |
| Medellín | Origen Huila 500 g | 2 |
| Bogotá | Origen Nariño 250 g | 3 |
| Cali | Prensa francesa | 1 |
| Pereira | Origen Huila 500 g | 1 |

En Cali hay un empate. La prensa aparece en la venta 3, antes que los otros productos. Con el historial vacío se obtiene `{}`. Si hay n ventas, como máximo hay n pares distintos de ciudad y producto. Contar y recorrer los grupos toma O(n) en promedio y hasta O(n) de memoria.

### Primer cliente con una sola compra

`primerClienteUnico` usa el conteo de `comprasPorCliente` y vuelve a recorrer las ventas en su orden original. C01 aparece tres veces, C02 y C03 dos veces cada uno. El primero con una sola compra es **C04**, en la venta 5. Sin ventas o si todos repiten, devuelve `null`. Los dos recorridos toman O(n) en promedio y el Map guarda O(c) entradas para c clientes.

Las pruebas de los combos, el empate y los arreglos vacíos se ejecutan con `node src/pruebas.js`.

---

## 12. La mejor racha y el presupuesto (Minirreto 11)

### Ventana de siete días

Los datos de septiembre vienen en miles de pesos. La posición 0 del arreglo representa el día 1. En un empate se conserva la primera semana. Si k no es un entero positivo o no hay suficientes días, las dos funciones devuelven `null`.

| Ventana | Días dentro de la ventana | Sale | Entra | Total en miles |
| --- | --- | ---: | ---: | ---: |
| Del 1 al 7 | 320, 410, 280, 390, 510, 620, 700 | — | — | 3.230 |
| Del 2 al 8 | 410, 280, 390, 510, 620, 700, 300 | 320 | 300 | 3.210 |
| Del 3 al 9 | 280, 390, 510, 620, 700, 300, 290 | 410 | 290 | 3.090 |

La mejor semana fue **del 24 al 30 de septiembre**. Sumó 440 + 500 + 590 + 650 + 720 + 400 + 370 = 3.670, es decir, **$3.670.000**.

| Prueba con k = 7 | Fuerza bruta (ms) | Ventana (ms) | Inicio y total obtenidos con ambas |
| --- | ---: | ---: | --- |
| Septiembre | 0,075 | 0,038 | Día 24, total 3.670 |
| 100.000 días aleatorios | 1,426 | 0,532 | Día 8.746, total 6.396 |

`node src/comparar.js` usa el mismo arreglo para las dos versiones y compara el día y el total. Los datos aleatorios cambian entre ejecuciones.

- `mejorSemanaBruta` suma k valores para cada una de las n − k + 1 posiciones. Cuesta O((n − k + 1) × k), acotado por O(nk). Con k fijo en 7 también es lineal, pero repite seis sumandos entre ventanas vecinas.
- `mejorSemana` suma los primeros k días y después actualiza el total con una suma y una resta por movimiento. Toma O(n) incluso si k crece. Las dos versiones usan O(1) de memoria adicional.

### Dos productos sin pasar el presupuesto

Ordeno una copia del catálogo por precio. Para $100.000 los punteros empiezan en los filtros y el molino. Los precios de la tabla están en miles de pesos.

| Izquierda | Derecha | Suma | Mejor hasta ahora | Movimiento |
| ---: | ---: | ---: | ---: | --- |
| 18 | 120 | 138 | — | Bajo la derecha. Incluso con el más barato, 120 se pasa. |
| 18 | 95 | 113 | — | Bajo la derecha. Tampoco hay pareja para 95. |
| 18 | 79 | 97 | 97 | Subo la izquierda. Con 18 ya logré su mayor suma posible. |
| 26 | 79 | 105 | 97 | Bajo la derecha porque 79 se pasa con todos los que quedan. |
| 26 | 45 | 71 | 97 | Subo la izquierda para acercarme al presupuesto. |
| 35 | 45 | 80 | 97 | Subo la izquierda. Bajar el otro precio reduciría la suma. |
| 42 | 45 | 87 | 97 | Subo la izquierda y los punteros se encuentran. |

- **$100.000** → filtros y Origen Huila 1 kg por $97.000. Sobran $3.000.
- **$140.000** → Origen Sierra 500 g y prensa francesa por $140.000.
- **$40.000** → `null`. No alcanza para dos productos distintos.

El recorrido con dos punteros cuesta O(p) porque cada movimiento descarta una posición. Ordenar los p productos cuesta O(p log p), así que ese es el costo total de `parMasCercano`. La copia usa O(p) de espacio y protege el orden original del catálogo.

---

## 13. Lanzamiento de Café Origen v1.0 (Minirreto 12)

### Integración

El reporte conserva el resumen, los totales por ciudad, las unidades por producto y el top 3. Para las nuevas consultas elegí el Map de compras compartido, el conteo por ciudad, la búsqueda de complementos, la ventana de siete días y los dos punteros.

La serie de septiembre del minirreto 11 cubre el mes completo. La uso cuando ejecuto `node src/reporte.js` porque las 12 ventas del día 1 solo cubren seis días. Al ejecutar `node src/reporte.js 100000`, la semana se calcula sumando las ventas generadas por día del mes. En ambos casos los valores se muestran en pesos.

### Verificación del lanzamiento

Comparé las cuatro secciones originales de la v0.1 y de la v1.0 usando el mismo historial en cada prueba. Coincidieron para 10.000 y 100.000 ventas. En la prueba del comando completo, con 100.000 ventas, se imprimieron las diez secciones en una mediana de 217,05 ms. Las condiciones y la comparación están en [RENDIMIENTO.md](RENDIMIENTO.md).

### Recorrido de la semana

| Minirreto | Qué quedó en el proyecto | Cómo se resolvió |
| ---: | --- | --- |
| 1 | Historial de 12 ventas | Identificación de campos, nombres de ciudades y cantidades en cero. |
| 2 | Totales, unidades, promedio y venta mayor | Acumuladores, filtros, búsqueda del máximo y prueba con un arreglo vacío. |
| 3 | Agrupaciones y ranking | Métodos de arreglo, diccionarios y ordenamiento de una copia. |
| 4 | Reporte v0.1 | Integración de indicadores y comprobación de que los datos conservaron su orden y contenido. |
| 5 | Generador y contador | Comparación del número de operaciones para cuatro tamaños de entrada. |
| 6 | Diagnóstico de clientes recurrentes | Traza de pares, medición de tiempos y revisión del costo de `includes`. |
| 7 | Total por ciudad en una pasada | Sustitución de arreglos intermedios por un acumulador. |
| 8 | Informe v0.2 | Clasificación del costo en tiempo y memoria y priorización del reporte más lento. |
| 9 | Clientes recurrentes en tiempo lineal | Dos conjuntos o un Map de frecuencias. El reporte reutiliza el Map. |
| 10 | Combo, producto estrella y cupón | Búsqueda del precio complementario y conteo de apariciones. |
| 11 | Mejor semana y pareja dentro del presupuesto | Ventana deslizante y punteros desde los extremos del catálogo ordenado. |
| 12 | Reporte v1.0 | Integración, comparación con la primera versión y ejecución con datos generados. |
