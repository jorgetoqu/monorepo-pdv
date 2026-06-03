# Testing — Backend Abarrotes

## Comando

```bash
cd backend
.\gradlew.bat test
```

Perfil activo en tests: `test` (H2 en memoria + Flyway).

## Suite

| Clase | Alcance |
|-------|---------|
| `ApiTest` | Login, catálogos, CRUD categoría, producto + venta, permisos CAJERO |

## Credenciales de prueba

Creadas por `DataSeeder` al arrancar:

| Usuario | Contraseña | Rol |
|---------|------------|-----|
| admin | admin123 | ADMIN |
| cajero | cajero123 | CAJERO |

## Patrones

- `@SpringBootTest` + `@AutoConfigureMockMvc`
- Login real para obtener JWT en `@BeforeEach`
- `@WithMockUser` para escenarios de autorización sin token

## Ampliar cobertura

Añadir métodos en `ApiTest` o clases `*ApiTest` por módulo (compras, cancelaciones, ajustes) según [testing-standards](../../../.cursor/rules/testing-standards.mdc).
