# Prompts Iniciales - Kanban de Posiciones

## Descripción del ejercicio
Crear la página "position" con vista Kanban para gestionar candidatos de una posición específica, permitiendo visualizar candidatos en columnas por fase del proceso y mover candidatos entre fases mediante drag & drop.

## Prompt 1: Servicio API
### Contexto
Necesitaba crear el servicio para comunicarme con los endpoints del backend.

### Prompt utilizado
```
Crea un nuevo servicio en frontend/src/services/positionService.ts siguiendo el patrón de candidateService.js pero usando TypeScript.
Debe incluir funciones para: getInterviewFlow, getCandidates, updateCandidateStage con sus tipos e interfaces.
```

### Resultado
Servicio TypeScript con interfaces tipadas y funciones axios para los 3 endpoints.

---

## Prompt 2: Componente Position (Kanban)
### Contexto
Crear el componente principal con la visualización del tablero Kanban.

### Prompt utilizado
```
Crea el componente frontend/src/components/Position.tsx usando React Bootstrap y TypeScript.
Requisitos: useParams para positionId, cargar datos con useEffect, mostrar título con botón volver, renderizar columnas por interviewStep y tarjetas de candidatos con nombre y puntuación.
```

### Resultado
Componente funcional con tablero Kanban, columnas dinámicas y tarjetas de candidatos.

---

## Prompt 3: Rutas y navegación
### Contexto
Conectar la nueva página con el sistema de rutas existente.

### Prompt utilizado
```
Modifica App.js para añadir la ruta /position/:id y Positions.tsx para que el botón "Ver proceso" navegue a la nueva página.
```

### Resultado
Navegación funcional entre listado de posiciones y detalle con Kanban.

---

## Prompt 4: Drag & Drop
### Contexto
Implementar la funcionalidad de arrastrar candidatos entre columnas.

### Prompt utilizado
```
Implementa drag & drop en Position.tsx usando @hello-pangea/dnd.
Envolver con DragDropContext, columnas como Droppable, tarjetas como Draggable.
Implementar handleDragEnd con optimistic update y llamada a updateCandidateStage.
```

### Resultado
Funcionalidad drag & drop completa con actualización optimista y manejo de errores.

---

## Prompt 5: Estilos responsive
### Contexto
Mejorar la apariencia visual y hacer el componente responsive.

### Prompt utilizado
```
Mejora los estilos de Position.tsx para que sea responsive: columnas horizontales en desktop con scroll, verticales en móvil. Añadir fondo gris, columnas blancas con bordes redondeados, sombras en tarjetas.
```

### Resultado
Interfaz pulida y responsive que se adapta a diferentes tamaños de pantalla.

---

## Resumen de archivos generados/modificados
- `frontend/src/services/positionService.ts` - Servicio API con tipos TypeScript
- `frontend/src/components/Position.tsx` - Componente Kanban con drag & drop
- `frontend/src/App.js` - Añadida ruta /position/:id
- `frontend/src/components/Positions.tsx` - Añadida navegación a detalle

## Comandos ejecutados
```bash
npm install axios
npm install @hello-pangea/dnd
npm start
```

## Notas adicionales
- Se corrigieron las URLs de los endpoints para coincidir con el backend (singular: /position/:id/)
- Se manejó la estructura anidada de la respuesta de interviewFlow
- Se implementó actualización optimista en el drag & drop con rollback en caso de error
```
