# Café Origen v1.0

Motor de analítica en JavaScript para consultar ventas de café, comparar productos y preparar una campaña de regalos. El reporte se ejecuta en la terminal y muestra los valores en pesos colombianos.

## Cómo ejecutarlo

Se necesitan Git y Node.js 18 o posterior. Solo se usan módulos de Node.js. Desde una terminal, clona el proyecto y ejecuta el reporte.

```sh
git clone https://github.com/Crossoby/cafe-origen-analitica.git
cd cafe-origen-analitica
node src/reporte.js
```

El reporte usa las 12 ventas del día 1. El total esperado es **$985.000** y los clientes recurrentes son **C01, C02 y C03**. Para la mejor semana usa la serie diaria de septiembre del minirreto 11, que cubre los 30 días del mes.

Para probar otro volumen, agrega una cantidad entera de ventas. Por ejemplo, para 100.000 ventas ejecuta lo siguiente.

```sh
node src/reporte.js 100000
```

En este modo, los totales diarios se calculan con el mismo historial generado que usa el resto del reporte. Los resultados cambian entre ejecuciones. El catálogo de regalos se mantiene fijo.

## Qué preguntas responde

1. ¿Cuánto se vendió, cuántas unidades se vendieron, cuál fue el ticket promedio y cuánto valió la venta más alta?
2. ¿Cuánto se vendió en cada ciudad?
3. ¿Cuántas unidades se vendieron de cada producto?
4. ¿Qué tres productos generaron más ingresos?
5. ¿Cuántos clientes volvieron a comprar? Se muestran hasta diez códigos con su número de compras.
6. ¿Qué producto aparece en más ventas de cada ciudad? En un empate gana el primero en aparecer.
7. ¿Qué dos productos suman exactamente $87.000?
8. ¿Cuál es el primer cliente del historial con una sola compra?
9. ¿Qué siete días consecutivos sumaron más ventas?
10. ¿Qué dos productos aprovechan mejor un presupuesto de $100.000 sin pasarse?

## Pruebas y mediciones

| Comando | Qué comprueba |
| --- | --- |
| `node src/pruebas.js` | Resultados esperados, empates, arreglos vacíos y presupuestos insuficientes. |
| `node src/comparar.js` | Coincidencia de las tres versiones de clientes recurrentes y de los dos cálculos de la mejor semana. |
| `node src/comparar.js --completa` | Incluye la función original con 100.000 ventas. Puede tardar alrededor de un minuto. |
| `node src/medir.js` | Conteo de operaciones, tiempos de la versión original y comparación de totales por ciudad. |
| `node src/medir.js --informe` | Medianas de las funciones de la v0.2 con 10.000 ventas. |

## Estructura del proyecto

| Archivo | Contenido |
| --- | --- |
| `src/datos.js` y `src/generador.js` | Historial del día 1 y generador de ventas de septiembre. |
| `src/catalogo.js` y `src/ventasDiarias.js` | Ocho productos de la campaña y serie mensual en miles de pesos. |
| `src/analitica.js` | Indicadores, agrupaciones, conteos, combos, ventanas y búsqueda de parejas. |
| `src/reporte.js` | Lectura del argumento y presentación de los resultados. |
| `src/pruebas.js`, `src/medir.js` y `src/comparar.js` | Verificaciones y mediciones. |
| `src/explorar.js` y `src/verficar.js` | Ejercicios iniciales del día 1. |
| [bitacora.md](bitacora.md) | Trazas, casos borde, decisiones y cierre de los doce minirretos. |
| [RENDIMIENTO.md](RENDIMIENTO.md) | Complejidades, tiempos y comparación entre versiones. |
