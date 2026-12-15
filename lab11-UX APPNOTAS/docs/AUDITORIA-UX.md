# Auditoría UX/UI — App Notas

## 1. Objetivo

Evaluar la aplicación de notas original, identificar sus problemas de
usabilidad y documentar las mejoras aplicadas.

## 2. Auditoría de las heurísticas de Nielsen

| Heurística | Problema original | Solución aplicada |
|---|---|---|
| Visibilidad del estado | Al agregar una nota no aparece una confirmación. | Mostrar mensajes de éxito, error e información. |
| Coincidencia con el mundo real | La interfaz presenta una función muy básica y poco explicativa. | Usar títulos y botones con nombres claros. |
| Control y libertad | No hay opción para recuperar una nota eliminada. | Añadir confirmación y botón para deshacer. |
| Prevención de errores | Se pueden agregar notas vacías. | Validar el texto antes de guardar. |
| Reconocer, no recordar | El campo solo utiliza un placeholder que desaparece al escribir. | Añadir una etiqueta visible asociada al campo. |

## 3. Leyes de usabilidad

### Ley de Fitts
Los botones tienen una altura mínima de 44px y un área de interacción
mayor para facilitar su selección.

### Ley de Hick
El filtro permite elegir entre todas las notas, las pendientes y las
completadas, de manera sencilla.

### Ley de Miller
El formulario y la lista de notas están separados en bloques para
organizar mejor la información.

## 4. Accesibilidad

- El campo de texto tiene una etiqueta visible.
- La página utiliza un solo encabezado principal h1.
- Los botones y campos tienen una altura mínima de 44px.
- El foco del teclado se distingue mediante :focus-visible.
- Los colores del texto y del fondo permiten una lectura clara.
- Los mensajes se anuncian mediante aria-live.
- No se incluyen imágenes en esta interfaz.

## 5. Mejoras funcionales

- Impedir el registro de notas vacías.
- Mostrar un mensaje después de cada acción.
- Permitir marcar las notas como completadas.
- Filtrar las notas por su estado.
- Confirmar la eliminación y permitir deshacerla.
- Guardar las notas en el navegador.

## 6. Evidencias

### Interfaz original

![Interfaz original](capturas/interfaz-antes.png)

### Interfaz rediseñada

![Interfaz rediseñada](capturas/interfaz-despues.png)
