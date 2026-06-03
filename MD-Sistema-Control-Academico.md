# MD - Sistema de Control Académico

**Modelo de Datos**

---

## Contenido

- [MD - Sistema de Control Académico](#md---sistema-de-control-académico)
- [Bitácora de cambios/mejoras](#bitácora-de-cambiosmejoras)
- [Involucrados relevantes](#involucrados-relevantes)
- [Objetivo del documento](#objetivo-del-documento)
- [Alcance del modelo](#alcance-del-modelo)
- [Convenciones de nomenclatura](#convenciones-de-nomenclatura)
- [Diagrama entidad-relación](#diagrama-entidad-relación)
- [Catálogos](#catálogos)
- [Entidades transaccionales](#entidades-transaccionales)
- [Entidades de seguridad y control](#entidades-de-seguridad-y-control)
- [Relaciones y cardinalidad](#relaciones-y-cardinalidad)
- [Restricciones e integridad referencial](#restricciones-e-integridad-referencial)
- [Índices](#índices)
- [Secuencias de folios](#secuencias-de-folios)
- [Datos semilla](#datos-semilla)
- [Mapeo funcionalidad ↔ modelo](#mapeo-funcionalidad--modelo)
- [DDL de referencia](#ddl-de-referencia)
- [Documentos relacionados](#documentos-relacionados)
- [Firmas](#firmas)

---

## Bitácora de cambios/mejoras

| Versión | Descripción del cambio | Autor | Fecha |
|---------|------------------------|-------|-------|
| V1 | Redacción inicial del modelo de datos | Ariel Alahin López Chávez | 01 jun 2026 |

---

## Involucrados relevantes

| Nombre | Puesto | Departamento | Contacto |
|--------|--------|--------------|----------|
| Ariel Alahin López Chávez | Product Owner / Desarrollador | Tecnología | — |
| Stakeholder | Director / Aprobador | Dirección | — |

---

## Objetivo del documento

Definir el **modelo de datos relacional** del Sistema de Control Académico V1, cubriendo todas las entidades, catálogos, relaciones, restricciones e índices necesarios para soportar la gestión de alumnos, profesores, materias, clases, inscripciones y autenticación del administrador.

Este documento es la referencia técnica para la implementación de la capa de persistencia con **Spring Data JPA / Hibernate** sobre **PostgreSQL** (producción) o **H2** (desarrollo).

---

## Alcance del modelo

### Incluye

- 3 tablas de catálogo (estatus general, periodo académico, estatus de inscripción).
- 5 entidades transaccionales (alumno, profesor, materia, clase, inscripción).
- 1 tabla de usuarios administradores.
- 1 tabla de secuencias para generación de folios.
- Campos de auditoría en todas las entidades transaccionales.
- Restricciones de unicidad, integridad referencial y reglas de negocio a nivel de BD.

### No incluye

- Tablas de calificaciones, asistencia, pagos o reportes (fuera de alcance V1).
- Tablas de roles múltiples o portal de alumno/profesor (V2).

---

## Convenciones de nomenclatura

| Elemento | Convención | Ejemplo |
|----------|------------|---------|
| Tablas | snake_case, singular | `alumno`, `cat_estatus_general` |
| Columnas | snake_case | `fecha_registro`, `cupo_disponible` |
| PK simple | `{entidad}_id` o nombre de negocio | `folio`, `codigo` |
| FK | `{tabla_referenciada}_id` o nombre de negocio | `materia_codigo`, `estatus_id` |
| Catálogos | prefijo `cat_` | `cat_periodo_academico` |
| Índices | `idx_{tabla}_{columna(s)}` | `idx_alumno_matricula` |
| Constraints únicos | `uk_{tabla}_{columna(s)}` | `uk_inscripcion_alumno_clase_activa` |

**Tipos de datos sugeridos (PostgreSQL):**

| Tipo lógico | Tipo PostgreSQL |
|-------------|-----------------|
| Identificador folio | `VARCHAR(10)` |
| Código materia | `VARCHAR(20)` |
| Texto corto | `VARCHAR(n)` |
| Texto largo | `TEXT` |
| Entero | `INTEGER` |
| Fecha | `DATE` |
| Fecha/hora | `TIMESTAMP WITH TIME ZONE` |
| Booleano | `BOOLEAN` |

---

## Diagrama entidad-relación

```mermaid
erDiagram
    cat_estatus_general ||--o{ alumno : tiene
    cat_estatus_general ||--o{ profesor : tiene
    cat_estatus_general ||--o{ materia : tiene
    cat_estatus_general ||--o{ clase : tiene
    cat_periodo_academico ||--o{ clase : pertenece
    cat_estatus_inscripcion ||--o{ inscripcion : tiene
    materia ||--o{ clase : contiene
    profesor ||--o{ clase : imparte
    alumno ||--o{ inscripcion : realiza
    clase ||--o{ inscripcion : recibe
    usuario_admin ||--o{ alumno : audita
    usuario_admin ||--o{ inscripcion : audita

    cat_estatus_general {
        bigint id PK
        varchar nombre UK
        boolean activo
    }
    cat_periodo_academico {
        bigint id PK
        varchar codigo UK
        varchar descripcion
        boolean activo
    }
    cat_estatus_inscripcion {
        bigint id PK
        varchar nombre UK
        boolean activo
    }
    alumno {
        varchar folio PK
        varchar nombre
        varchar apellidos
        varchar email UK
        varchar matricula UK
        bigint estatus_id FK
        timestamp fecha_registro
        varchar registro_por
        timestamp ultima_modificacion
        varchar modificado_por
    }
    profesor {
        varchar folio PK
        varchar nombre
        varchar apellidos
        varchar email UK
        varchar especialidad
        bigint estatus_id FK
        timestamp fecha_registro
        varchar registro_por
        timestamp ultima_modificacion
        varchar modificado_por
    }
    materia {
        varchar codigo PK
        varchar nombre
        text descripcion
        integer creditos
        bigint estatus_id FK
        timestamp fecha_registro
        varchar registro_por
        timestamp ultima_modificacion
        varchar modificado_por
    }
    clase {
        varchar folio PK
        varchar materia_codigo FK
        varchar profesor_folio FK
        varchar nombre_grupo
        varchar horario
        integer cupo_maximo
        integer cupo_disponible
        bigint periodo_id FK
        bigint estatus_id FK
        timestamp fecha_registro
        varchar registro_por
        timestamp ultima_modificacion
        varchar modificado_por
    }
    inscripcion {
        varchar folio PK
        varchar alumno_folio FK
        varchar clase_folio FK
        date fecha_inscripcion
        bigint estatus_id FK
        timestamp fecha_registro
        varchar registro_por
        timestamp ultima_modificacion
        varchar modificado_por
    }
    usuario_admin {
        bigint id PK
        varchar username UK
        varchar password_hash
        boolean activo
        timestamp fecha_registro
    }
    secuencia_folio {
        varchar entidad PK
        integer ultimo_numero
    }
```

---

## Catálogos

### cat_estatus_general

Estados reutilizables para alumno, profesor, materia y clase.

| Columna | Tipo | Nulo | Descripción |
|---------|------|------|-------------|
| `id` | BIGINT | NO | PK. Identificador del catálogo. |
| `nombre` | VARCHAR(50) | NO | Valor visible (Activo, Inactivo). Único. |
| `activo` | BOOLEAN | NO | Indica si el valor está disponible en dropdowns. Default `TRUE`. |

**Valores semilla:**

| id | nombre | activo |
|----|--------|--------|
| 1 | Activo | true |
| 2 | Inactivo | true |

---

### cat_periodo_academico

Periodos en los que se ofertan clases.

| Columna | Tipo | Nulo | Descripción |
|---------|------|------|-------------|
| `id` | BIGINT | NO | PK. |
| `codigo` | VARCHAR(20) | NO | Código del periodo (2026-1). Único. |
| `descripcion` | VARCHAR(100) | SÍ | Descripción opcional del periodo. |
| `activo` | BOOLEAN | NO | Disponible en dropdowns. Default `TRUE`. |

**Valores semilla:**

| id | codigo | descripcion | activo |
|----|--------|-------------|--------|
| 1 | 2026-1 | Primer periodo 2026 | true |
| 2 | 2026-2 | Segundo periodo 2026 | true |
| 3 | 2026-3 | Tercer periodo 2026 | true |

---

### cat_estatus_inscripcion

Estados del ciclo de vida de una inscripción.

| Columna | Tipo | Nulo | Descripción |
|---------|------|------|-------------|
| `id` | BIGINT | NO | PK. |
| `nombre` | VARCHAR(50) | NO | Valor visible (Inscrito, Cancelado). Único. |
| `activo` | BOOLEAN | NO | Disponible en dropdowns. Default `TRUE`. |

**Valores semilla:**

| id | nombre | activo |
|----|--------|--------|
| 1 | Inscrito | true |
| 2 | Cancelado | true |

---

## Entidades transaccionales

### alumno

Almacena la información de los estudiantes de la institución.

| Columna | Tipo | Nulo | Descripción |
|---------|------|------|-------------|
| `folio` | VARCHAR(10) | NO | **PK.** Generado automáticamente. Formato: `ALU` + 5 dígitos (ALU00001). |
| `nombre` | VARCHAR(100) | NO | Nombre(s) del alumno. |
| `apellidos` | VARCHAR(150) | NO | Apellidos del alumno. |
| `email` | VARCHAR(150) | NO | Correo electrónico. **Único.** |
| `matricula` | VARCHAR(20) | NO | Identificador académico. **Único.** |
| `estatus_id` | BIGINT | NO | **FK → cat_estatus_general.id.** Default: 1 (Activo). |
| `fecha_registro` | TIMESTAMP | NO | Fecha/hora de creación del registro. |
| `registro_por` | VARCHAR(100) | NO | Usuario administrador que creó el registro. |
| `ultima_modificacion` | TIMESTAMP | SÍ | Fecha/hora de la última actualización. |
| `modificado_por` | VARCHAR(100) | SÍ | Usuario que realizó la última modificación. |

**Reglas asociadas:** RN03, RN04, RN05, RN07, RN10.

---

### profesor

Almacena la información del personal docente.

| Columna | Tipo | Nulo | Descripción |
|---------|------|------|-------------|
| `folio` | VARCHAR(10) | NO | **PK.** Formato: `PRO` + 5 dígitos (PRO00001). |
| `nombre` | VARCHAR(100) | NO | Nombre(s) del profesor. |
| `apellidos` | VARCHAR(150) | NO | Apellidos del profesor. |
| `email` | VARCHAR(150) | NO | Correo electrónico. **Único.** |
| `especialidad` | VARCHAR(100) | NO | Área de especialidad del docente. |
| `estatus_id` | BIGINT | NO | **FK → cat_estatus_general.id.** Default: 1 (Activo). |
| `fecha_registro` | TIMESTAMP | NO | Fecha/hora de creación. |
| `registro_por` | VARCHAR(100) | NO | Usuario que creó el registro. |
| `ultima_modificacion` | TIMESTAMP | SÍ | Última actualización. |
| `modificado_por` | VARCHAR(100) | SÍ | Usuario que modificó. |

**Reglas asociadas:** RN03, RN04, RN05, RN07, RN09.

---

### materia

Catálogo académico de asignaturas.

| Columna | Tipo | Nulo | Descripción |
|---------|------|------|-------------|
| `codigo` | VARCHAR(20) | NO | **PK.** Definido por el usuario (ej. MAT101). |
| `nombre` | VARCHAR(150) | NO | Nombre de la materia. |
| `descripcion` | TEXT | SÍ | Descripción opcional. Máx. 500 caracteres en validación de aplicación. |
| `creditos` | INTEGER | NO | Créditos académicos. Debe ser > 0. |
| `estatus_id` | BIGINT | NO | **FK → cat_estatus_general.id.** Default: 1 (Activo). |
| `fecha_registro` | TIMESTAMP | NO | Fecha/hora de creación. |
| `registro_por` | VARCHAR(100) | NO | Usuario que creó el registro. |
| `ultima_modificacion` | TIMESTAMP | SÍ | Última actualización. |
| `modificado_por` | VARCHAR(100) | SÍ | Usuario que modificó. |

**Reglas asociadas:** RN07, RN08.

**Constraint de aplicación:** `creditos > 0`.

---

### clase

Sección o grupo de una materia impartida por un profesor en un periodo determinado.

| Columna | Tipo | Nulo | Descripción |
|---------|------|------|-------------|
| `folio` | VARCHAR(10) | NO | **PK.** Formato: `CLA` + 5 dígitos (CLA00001). |
| `materia_codigo` | VARCHAR(20) | NO | **FK → materia.codigo.** |
| `profesor_folio` | VARCHAR(10) | NO | **FK → profesor.folio.** |
| `nombre_grupo` | VARCHAR(50) | NO | Identificador del grupo (Grupo A, Grupo B). |
| `horario` | VARCHAR(100) | NO | Horario de la clase. |
| `cupo_maximo` | INTEGER | NO | Capacidad máxima de alumnos. Debe ser > 0. |
| `cupo_disponible` | INTEGER | NO | Cupo restante. Se inicializa = cupo_maximo. |
| `periodo_id` | BIGINT | NO | **FK → cat_periodo_academico.id.** |
| `estatus_id` | BIGINT | NO | **FK → cat_estatus_general.id.** Default: 1 (Activo). |
| `fecha_registro` | TIMESTAMP | NO | Fecha/hora de creación. |
| `registro_por` | VARCHAR(100) | NO | Usuario que creó el registro. |
| `ultima_modificacion` | TIMESTAMP | SÍ | Última actualización. |
| `modificado_por` | VARCHAR(100) | SÍ | Usuario que modificó. |

**Reglas asociadas:** RN13, RN14, RN15, RN16.

**Constraints de aplicación:**

- Al crear: `cupo_disponible = cupo_maximo`.
- Al editar: `cupo_maximo >= COUNT(inscripciones con estatus Inscrito)`.
- Siempre: `cupo_disponible >= 0` y `cupo_disponible <= cupo_maximo`.

---

### inscripcion

Vincula un alumno con una clase. Representa la suscripción del alumno al curso.

| Columna | Tipo | Nulo | Descripción |
|---------|------|------|-------------|
| `folio` | VARCHAR(10) | NO | **PK.** Formato: `INS` + 5 dígitos (INS00001). |
| `alumno_folio` | VARCHAR(10) | NO | **FK → alumno.folio.** |
| `clase_folio` | VARCHAR(10) | NO | **FK → clase.folio.** |
| `fecha_inscripcion` | DATE | NO | Fecha en que se realizó la inscripción. Default: fecha del sistema. |
| `estatus_id` | BIGINT | NO | **FK → cat_estatus_inscripcion.id.** Default: 1 (Inscrito). |
| `fecha_registro` | TIMESTAMP | NO | Fecha/hora de creación del registro. |
| `registro_por` | VARCHAR(100) | NO | Usuario que registró la inscripción. |
| `ultima_modificacion` | TIMESTAMP | SÍ | Última actualización (ej. cancelación). |
| `modificado_por` | VARCHAR(100) | SÍ | Usuario que modificó. |

**Reglas asociadas:** RN01, RN02, RN06.

**Constraint crítico:** No puede existir más de una inscripción **activa** (estatus = Inscrito) para la misma combinación `alumno_folio` + `clase_folio`.

---

## Entidades de seguridad y control

### usuario_admin

Credenciales del administrador del sistema (V1).

| Columna | Tipo | Nulo | Descripción |
|---------|------|------|-------------|
| `id` | BIGINT | NO | **PK.** Autoincremental. |
| `username` | VARCHAR(50) | NO | Nombre de usuario. **Único.** |
| `password_hash` | VARCHAR(255) | NO | Contraseña hasheada (BCrypt). |
| `activo` | BOOLEAN | NO | Indica si la cuenta está habilitada. Default `TRUE`. |
| `fecha_registro` | TIMESTAMP | NO | Fecha de creación de la cuenta. |

**Nota:** Los campos `registro_por` y `modificado_por` de las entidades transaccionales almacenan el `username` del administrador autenticado.

---

### secuencia_folio

Control de generación de folios consecutivos por entidad.

| Columna | Tipo | Nulo | Descripción |
|---------|------|------|-------------|
| `entidad` | VARCHAR(20) | NO | **PK.** Nombre de la entidad (ALUMNO, PROFESOR, CLASE, INSCRIPCION). |
| `ultimo_numero` | INTEGER | NO | Último consecutivo asignado. Default 0. |

**Valores semilla:**

| entidad | ultimo_numero |
|---------|---------------|
| ALUMNO | 0 |
| PROFESOR | 0 |
| CLASE | 0 |
| INSCRIPCION | 0 |

**Lógica de generación:**

```
folio = prefijo + LPAD(ultimo_numero + 1, 5, '0')
```

Ejemplo: entidad ALUMNO, ultimo_numero = 0 → folio `ALU00001`.

---

## Relaciones y cardinalidad

| Relación | Cardinalidad | Descripción |
|----------|--------------|-------------|
| materia → clase | 1:N | Una materia puede tener múltiples clases (grupos/secciones). |
| profesor → clase | 1:N | Un profesor puede impartir múltiples clases. |
| alumno → inscripcion | 1:N | Un alumno puede tener múltiples inscripciones (en distintas clases). |
| clase → inscripcion | 1:N | Una clase puede tener múltiples inscripciones. |
| cat_estatus_general → entidades | 1:N | Estatus compartido por alumno, profesor, materia y clase. |
| cat_periodo_academico → clase | 1:N | Un periodo agrupa múltiples clases. |
| cat_estatus_inscripcion → inscripcion | 1:N | Estatus del ciclo de vida de la inscripción. |

**Diagrama simplificado de flujo de datos:**

```
materia ──< clase >── profesor
                  │
                  └──< inscripcion >── alumno
```

---

## Restricciones e integridad referencial

### Claves foráneas

| Tabla | Columna | Referencia | ON DELETE | ON UPDATE |
|-------|---------|------------|-----------|-----------|
| alumno | estatus_id | cat_estatus_general.id | RESTRICT | CASCADE |
| profesor | estatus_id | cat_estatus_general.id | RESTRICT | CASCADE |
| materia | estatus_id | cat_estatus_general.id | RESTRICT | CASCADE |
| clase | materia_codigo | materia.codigo | RESTRICT | CASCADE |
| clase | profesor_folio | profesor.folio | RESTRICT | CASCADE |
| clase | periodo_id | cat_periodo_academico.id | RESTRICT | CASCADE |
| clase | estatus_id | cat_estatus_general.id | RESTRICT | CASCADE |
| inscripcion | alumno_folio | alumno.folio | RESTRICT | CASCADE |
| inscripcion | clase_folio | clase.folio | RESTRICT | CASCADE |
| inscripcion | estatus_id | cat_estatus_inscripcion.id | RESTRICT | CASCADE |

**ON DELETE RESTRICT:** Garantiza baja lógica en aplicación; no se eliminan registros padre con dependencias activas.

### Restricciones UNIQUE

| Constraint | Tabla | Columna(s) |
|------------|-------|------------|
| uk_alumno_email | alumno | email |
| uk_alumno_matricula | alumno | matricula |
| uk_profesor_email | profesor | email |
| uk_usuario_admin_username | usuario_admin | username |
| uk_cat_estatus_general_nombre | cat_estatus_general | nombre |
| uk_cat_periodo_codigo | cat_periodo_academico | codigo |
| uk_cat_estatus_inscripcion_nombre | cat_estatus_inscripcion | nombre |

### Restricciones UNIQUE parciales (inscripción activa)

Para impedir inscripciones duplicadas activas (RN02), se recomienda un índice único parcial:

```sql
CREATE UNIQUE INDEX uk_inscripcion_alumno_clase_activa
ON inscripcion (alumno_folio, clase_folio)
WHERE estatus_id = 1;  -- 1 = Inscrito
```

### Check constraints

| Tabla | Constraint | Condición |
|-------|------------|-----------|
| materia | chk_materia_creditos | creditos > 0 |
| clase | chk_clase_cupo_maximo | cupo_maximo > 0 |
| clase | chk_clase_cupo_disponible | cupo_disponible >= 0 AND cupo_disponible <= cupo_maximo |
| inscripcion | — | Validación de cupo en capa de servicio (transaccional) |

### Reglas de negocio implementadas en capa de servicio

Las siguientes reglas se validan en el backend (Spring Boot) con soporte transaccional, no solo en BD:

| Regla | Implementación |
|-------|----------------|
| RN01 | Validar `clase.cupo_disponible > 0` antes de insertar inscripción. |
| RN06 | Al cancelar: `UPDATE estatus_id = 2`, `clase.cupo_disponible += 1` en misma transacción. |
| RN08–RN10 | Consultas de dependencias antes de cambiar estatus a Inactivo. |
| RN14 | Al crear clase: `cupo_disponible = cupo_maximo`. |
| RN15 | Al editar clase: validar `cupo_maximo >= inscritos activos`. |

---

## Índices

| Índice | Tabla | Columna(s) | Propósito |
|--------|-------|------------|-----------|
| idx_alumno_estatus | alumno | estatus_id | Filtros de listado y dropdowns. |
| idx_alumno_matricula | alumno | matricula | Búsqueda por matrícula. |
| idx_alumno_nombre | alumno | nombre, apellidos | Búsqueda por nombre. |
| idx_profesor_estatus | profesor | estatus_id | Filtros de listado. |
| idx_materia_estatus | materia | estatus_id | Filtros de listado. |
| idx_clase_materia | clase | materia_codigo | Filtro por materia. |
| idx_clase_profesor | clase | profesor_folio | Filtro por profesor. |
| idx_clase_periodo | clase | periodo_id | Filtro por periodo. |
| idx_clase_estatus | clase | estatus_id | Filtros y dropdown inscripción. |
| idx_clase_cupo | clase | cupo_disponible | Clases con cupo disponible. |
| idx_inscripcion_alumno | inscripcion | alumno_folio | Tab inscripciones del alumno. |
| idx_inscripcion_clase | inscripcion | clase_folio | Tab alumnos inscritos de la clase. |
| idx_inscripcion_estatus | inscripcion | estatus_id | Filtros de listado. |

---

## Secuencias de folios

| Entidad | Prefijo | Formato | Ejemplo | Generado por |
|---------|---------|---------|---------|--------------|
| Alumno | ALU | ALU + 5 dígitos | ALU00001 | secuencia_folio (ALUMNO) |
| Profesor | PRO | PRO + 5 dígitos | PRO00001 | secuencia_folio (PROFESOR) |
| Clase | CLA | CLA + 5 dígitos | CLA00001 | secuencia_folio (CLASE) |
| Inscripción | INS | INS + 5 dígitos | INS00001 | secuencia_folio (INSCRIPCION) |
| Materia | — | Definido por usuario | MAT101 | No usa secuencia |

**Proceso transaccional de generación:**

1. `SELECT ultimo_numero FROM secuencia_folio WHERE entidad = ? FOR UPDATE`
2. `UPDATE secuencia_folio SET ultimo_numero = ultimo_numero + 1`
3. Construir folio con prefijo + número con padding.
4. Insertar registro con folio generado.

---

## Datos semilla

Script de carga inicial mínimo para entorno de desarrollo:

```sql
-- Catálogos
INSERT INTO cat_estatus_general (id, nombre, activo) VALUES (1, 'Activo', true), (2, 'Inactivo', true);
INSERT INTO cat_periodo_academico (id, codigo, descripcion, activo) VALUES
  (1, '2026-1', 'Primer periodo 2026', true),
  (2, '2026-2', 'Segundo periodo 2026', true),
  (3, '2026-3', 'Tercer periodo 2026', true);
INSERT INTO cat_estatus_inscripcion (id, nombre, activo) VALUES (1, 'Inscrito', true), (2, 'Cancelado', true);

-- Secuencias
INSERT INTO secuencia_folio (entidad, ultimo_numero) VALUES
  ('ALUMNO', 0), ('PROFESOR', 0), ('CLASE', 0), ('INSCRIPCION', 0);

-- Administrador (password: admin123 — reemplazar hash en producción)
INSERT INTO usuario_admin (username, password_hash, activo, fecha_registro)
VALUES ('admin', '$2a$10$...', true, NOW());
```

---

## Mapeo funcionalidad ↔ modelo

| Módulo / Pantalla | Tablas principales | Operaciones |
|-------------------|-------------------|-------------|
| Nuevo Alumno | alumno, cat_estatus_general, secuencia_folio | INSERT |
| Listado Alumnos | alumno, cat_estatus_general | SELECT |
| Detalle Alumno | alumno, inscripcion, clase, materia | SELECT, UPDATE |
| Nuevo Profesor | profesor, cat_estatus_general, secuencia_folio | INSERT |
| Listado Profesores | profesor | SELECT |
| Detalle Profesor | profesor, clase | SELECT, UPDATE |
| Nueva Materia | materia, cat_estatus_general | INSERT |
| Listado Materias | materia | SELECT |
| Detalle Materia | materia, clase | SELECT, UPDATE |
| Nueva Clase | clase, materia, profesor, cat_periodo_academico, secuencia_folio | INSERT |
| Listado Clases | clase, materia, profesor, cat_periodo_academico | SELECT |
| Detalle Clase | clase, inscripcion, alumno | SELECT, UPDATE |
| Nueva Inscripción | inscripcion, alumno, clase, secuencia_folio | INSERT + UPDATE clase.cupo_disponible |
| Listado Inscripciones | inscripcion, alumno, clase, materia | SELECT |
| Detalle Inscripción | inscripcion, alumno, clase, materia, profesor | SELECT, UPDATE (cancelación) |
| Login | usuario_admin | SELECT (autenticación) |
| Dropdowns catálogo | cat_* | SELECT WHERE activo = true |

---

## DDL de referencia

```sql
-- ============================================================
-- MD - Sistema de Control Académico
-- DDL de referencia PostgreSQL V1
-- ============================================================

CREATE TABLE cat_estatus_general (
    id          BIGSERIAL PRIMARY KEY,
    nombre      VARCHAR(50)  NOT NULL,
    activo      BOOLEAN      NOT NULL DEFAULT TRUE,
    CONSTRAINT uk_cat_estatus_general_nombre UNIQUE (nombre)
);

CREATE TABLE cat_periodo_academico (
    id          BIGSERIAL PRIMARY KEY,
    codigo      VARCHAR(20)  NOT NULL,
    descripcion VARCHAR(100),
    activo      BOOLEAN      NOT NULL DEFAULT TRUE,
    CONSTRAINT uk_cat_periodo_codigo UNIQUE (codigo)
);

CREATE TABLE cat_estatus_inscripcion (
    id          BIGSERIAL PRIMARY KEY,
    nombre      VARCHAR(50)  NOT NULL,
    activo      BOOLEAN      NOT NULL DEFAULT TRUE,
    CONSTRAINT uk_cat_estatus_inscripcion_nombre UNIQUE (nombre)
);

CREATE TABLE usuario_admin (
    id              BIGSERIAL PRIMARY KEY,
    username        VARCHAR(50)  NOT NULL,
    password_hash   VARCHAR(255) NOT NULL,
    activo          BOOLEAN      NOT NULL DEFAULT TRUE,
    fecha_registro  TIMESTAMP    NOT NULL DEFAULT NOW(),
    CONSTRAINT uk_usuario_admin_username UNIQUE (username)
);

CREATE TABLE secuencia_folio (
    entidad         VARCHAR(20) PRIMARY KEY,
    ultimo_numero   INTEGER     NOT NULL DEFAULT 0
);

CREATE TABLE alumno (
    folio               VARCHAR(10)  PRIMARY KEY,
    nombre              VARCHAR(100) NOT NULL,
    apellidos           VARCHAR(150) NOT NULL,
    email               VARCHAR(150) NOT NULL,
    matricula           VARCHAR(20)  NOT NULL,
    estatus_id          BIGINT       NOT NULL DEFAULT 1 REFERENCES cat_estatus_general(id),
    fecha_registro      TIMESTAMP    NOT NULL DEFAULT NOW(),
    registro_por        VARCHAR(100) NOT NULL,
    ultima_modificacion TIMESTAMP,
    modificado_por      VARCHAR(100),
    CONSTRAINT uk_alumno_email UNIQUE (email),
    CONSTRAINT uk_alumno_matricula UNIQUE (matricula)
);

CREATE TABLE profesor (
    folio               VARCHAR(10)  PRIMARY KEY,
    nombre              VARCHAR(100) NOT NULL,
    apellidos           VARCHAR(150) NOT NULL,
    email               VARCHAR(150) NOT NULL,
    especialidad        VARCHAR(100) NOT NULL,
    estatus_id          BIGINT       NOT NULL DEFAULT 1 REFERENCES cat_estatus_general(id),
    fecha_registro      TIMESTAMP    NOT NULL DEFAULT NOW(),
    registro_por        VARCHAR(100) NOT NULL,
    ultima_modificacion TIMESTAMP,
    modificado_por      VARCHAR(100),
    CONSTRAINT uk_profesor_email UNIQUE (email)
);

CREATE TABLE materia (
    codigo              VARCHAR(20)  PRIMARY KEY,
    nombre              VARCHAR(150) NOT NULL,
    descripcion         TEXT,
    creditos            INTEGER      NOT NULL,
    estatus_id          BIGINT       NOT NULL DEFAULT 1 REFERENCES cat_estatus_general(id),
    fecha_registro      TIMESTAMP    NOT NULL DEFAULT NOW(),
    registro_por        VARCHAR(100) NOT NULL,
    ultima_modificacion TIMESTAMP,
    modificado_por      VARCHAR(100),
    CONSTRAINT chk_materia_creditos CHECK (creditos > 0)
);

CREATE TABLE clase (
    folio               VARCHAR(10)  PRIMARY KEY,
    materia_codigo      VARCHAR(20)  NOT NULL REFERENCES materia(codigo),
    profesor_folio      VARCHAR(10)  NOT NULL REFERENCES profesor(folio),
    nombre_grupo        VARCHAR(50)  NOT NULL,
    horario             VARCHAR(100) NOT NULL,
    cupo_maximo         INTEGER      NOT NULL,
    cupo_disponible     INTEGER      NOT NULL,
    periodo_id          BIGINT       NOT NULL REFERENCES cat_periodo_academico(id),
    estatus_id          BIGINT       NOT NULL DEFAULT 1 REFERENCES cat_estatus_general(id),
    fecha_registro      TIMESTAMP    NOT NULL DEFAULT NOW(),
    registro_por        VARCHAR(100) NOT NULL,
    ultima_modificacion TIMESTAMP,
    modificado_por      VARCHAR(100),
    CONSTRAINT chk_clase_cupo_maximo CHECK (cupo_maximo > 0),
    CONSTRAINT chk_clase_cupo_disponible CHECK (cupo_disponible >= 0 AND cupo_disponible <= cupo_maximo)
);

CREATE TABLE inscripcion (
    folio               VARCHAR(10) PRIMARY KEY,
    alumno_folio        VARCHAR(10) NOT NULL REFERENCES alumno(folio),
    clase_folio         VARCHAR(10) NOT NULL REFERENCES clase(folio),
    fecha_inscripcion   DATE        NOT NULL DEFAULT CURRENT_DATE,
    estatus_id          BIGINT      NOT NULL DEFAULT 1 REFERENCES cat_estatus_inscripcion(id),
    fecha_registro      TIMESTAMP   NOT NULL DEFAULT NOW(),
    registro_por        VARCHAR(100) NOT NULL,
    ultima_modificacion TIMESTAMP,
    modificado_por      VARCHAR(100)
);

CREATE UNIQUE INDEX uk_inscripcion_alumno_clase_activa
    ON inscripcion (alumno_folio, clase_folio)
    WHERE estatus_id = 1;

-- Índices de rendimiento
CREATE INDEX idx_alumno_estatus ON alumno (estatus_id);
CREATE INDEX idx_alumno_matricula ON alumno (matricula);
CREATE INDEX idx_profesor_estatus ON profesor (estatus_id);
CREATE INDEX idx_materia_estatus ON materia (estatus_id);
CREATE INDEX idx_clase_materia ON clase (materia_codigo);
CREATE INDEX idx_clase_profesor ON clase (profesor_folio);
CREATE INDEX idx_clase_periodo ON clase (periodo_id);
CREATE INDEX idx_clase_estatus ON clase (estatus_id);
CREATE INDEX idx_clase_cupo ON clase (cupo_disponible);
CREATE INDEX idx_inscripcion_alumno ON inscripcion (alumno_folio);
CREATE INDEX idx_inscripcion_clase ON inscripcion (clase_folio);
CREATE INDEX idx_inscripcion_estatus ON inscripcion (estatus_id);
```

### Mapeo JPA sugerido

| Tabla SQL | Entidad JPA | @Table |
|-----------|-------------|--------|
| alumno | Alumno | `alumno` |
| profesor | Profesor | `profesor` |
| materia | Materia | `materia` |
| clase | Clase | `clase` |
| inscripcion | Inscripcion | `inscripcion` |
| cat_estatus_general | CatEstatusGeneral | `cat_estatus_general` |
| cat_periodo_academico | CatPeriodoAcademico | `cat_periodo_academico` |
| cat_estatus_inscripcion | CatEstatusInscripcion | `cat_estatus_inscripcion` |
| usuario_admin | UsuarioAdmin | `usuario_admin` |
| secuencia_folio | SecuenciaFolio | `secuencia_folio` |

---

## Documentos relacionados

| Documento | Descripción |
|-----------|-------------|
| [DP-Sistema-Control-Academico.md](DP-Sistema-Control-Academico.md) | Descripción de Producto. Alcance funcional, prototipos y reglas de negocio. |
| [EDR-Sistema-Control-Academico.md](EDR-Sistema-Control-Academico.md) | Especificación de Requerimientos. HUs, criterios de aceptación y restricciones técnicas. |
| MD-Sistema-Control-Academico.md | Este documento. Modelo de datos relacional completo. |

---

## Firmas

| Rol | Nombre | Firma | Fecha |
|-----|--------|-------|-------|
| Stakeholder | | | |
| Product Owner | Ariel Alahin López Chávez | | 01 jun 2026 |
