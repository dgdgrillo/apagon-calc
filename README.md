# Apagón Calc

Aplicación web que calcula cuántas horas dura la batería de un inversor durante un apagón, según los equipos conectados.

## Problema

En Cuba los apagones son largos y frecuentes. Muchas familias y estudiantes tienen un inversor con batería, pero no saben cuántas horas les aguanta ni qué equipos pueden usar a la vez sin sobrecargarlo.

## Funcionalidad principal

- Datos del sistema: voltaje (12/24/48 V), capacidad en Ah, tipo de batería (plomo-ácido o litio), potencia del inversor, eficiencia y duración del apagón.
- Lista de equipos con ejemplos realistas; se pueden activar, quitar y agregar equipos propios.
- Cálculo automático de la energía útil, la carga total y las horas de autonomía.
- Semáforo y barra que indican si la batería alcanza para el apagón.
- Aviso si la carga supera la potencia del inversor y sugerencia de qué equipos apagar.
- Validación de entradas y guardado de datos en el navegador (`localStorage`).

## Cómo se calcula

```
Energía útil (Wh) = Voltaje × Ah × descarga útil × eficiencia
Autonomía (h)     = Energía útil ÷ carga total (W)
```

La descarga útil es del 50 % en plomo-ácido y del 80 % en litio.

## Cómo usarla

No necesita instalación ni internet. Descarga el repositorio y abre `index.html` en el navegador.

## Herramienta de IA utilizada

El código inicial fue generado con **Claude** (Anthropic) a partir de un prompt en lenguaje natural. Después se probó la aplicación y se hicieron mejoras. Esta app es parte de la Actividad 2 de Programación Web (Reto Vibe Coding).

## Limitaciones conocidas

- Los watts de los equipos de ejemplo son aproximados; hay que revisar la etiqueta de cada equipo.
- No considera el pico de arranque de equipos como la nevera ni la pérdida de capacidad de una batería vieja.
- Los datos se guardan solo en el navegador y no se comparten entre dispositivos.
