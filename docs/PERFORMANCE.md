# Estándares de rendimiento

Estándar obligatorio para **módulos CRUD y listados** (backend y frontend).

---

## Resumen por fases

| Fase | Backend | Frontend |
|------|---------|----------|
| **1** | Queries sin N+1; fetch/join de relaciones necesarias en listado y detalle | — |
| **2** | Respuesta paginada; endpoints `/opciones` o equivalentes para selects | Filtros listos antes de fetch; cancelar peticiones obsoletas |
| **3** | DTOs ligeros para dropdowns; batch fetch si aplica | Caché de sesión para catálogos; selects usan opciones, no listados completos |
| **4** | Paginación con límites (default 20, max 100); índices en BD | Componente de paginación; reset de página al cambiar filtros |

---

## Fase 1 — Consultas backend

### Reglas

1. Todo acceso a relaciones lazy en listados/detalle debe resolverse en la misma query o con fetch explícito.
2. Detalle por ID: método dedicado (`findDetalleBy*`) con relaciones cargadas.
3. No usar `findById` genérico para respuestas enriquecidas si provoca N+1.

### Implementación (orientativa)

- Repositories: queries con join/fetch donde el mapper lo requiera.
- Servicios: transacciones de solo lectura en listados.

---

## Fase 2 — Contrato API de listados

### Respuesta paginada (ejemplo)

```json
{
  "content": [],
  "page": 0,
  "size": 20,
  "totalElements": 0,
  "totalPages": 0
}
```

### Query params

| Param | Default | Max |
|-------|---------|-----|
| `page` | 0 | — |
| `size` | 20 | 100 |

### Endpoints auxiliares

| Ruta | Uso |
|------|-----|
| `GET /{recurso}/opciones` | Dropdowns y selects |
| `GET /{recurso}/filtradas` | Pestañas o vistas filtradas en detalle |

### Frontend

- No disparar listado hasta que filtros obligatorios estén listos (`filtersReady`).
- `AbortController` o equivalente al cambiar filtros rápidamente.
- Filtros por defecto acordes al dominio (ej. solo activos).

---

## Fase 3 — Opciones ligeras y caché

### Backend

- DTO mínimo para opciones: `{ value, label }` sin campos de auditoría.
- Queries de opciones sin columnas innecesarias.

### Frontend

- Caché en memoria de sesión para catálogos estables.
- Componentes select consumen `/opciones`, no el listado paginado completo.

---

## Fase 4 — Paginación e índices

### Backend

- Constantes: `DEFAULT_SIZE = 20`, `MAX_SIZE = 100`.
- Índices en columnas de filtro y FK documentados en `sql/`.

### Frontend

- Componente de paginación reutilizable.
- Al cambiar filtro de búsqueda: volver a página 0.

---

## Rules Cursor

- Raíz: `.cursor/rules/performance-standards.mdc`
- Copiar reglas específicas del pack a `backend/.cursor/rules` y `frontend/.cursor/rules`.

---

## Verificación

Antes de cerrar un módulo CRUD:

- [ ] Fase 1 aplicada en listado y detalle
- [ ] Fase 2: paginación y opciones
- [ ] Fase 3: selects y caché
- [ ] Fase 4: límites e índices documentados
