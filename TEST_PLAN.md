# Plan de Pruebas (TEST PLAN)

## 1. Nombre del proyecto

**Proyecto Final de QA Automation:** Automatización de Pruebas API y UI con Newman, Playwright y GitHub Actions (CI) para TestYard y Toolshop.

## 2. Aplicaciones bajo prueba

**TestYard**
**URL Web / UI:** `https://testyard.onrender.com/`
**Documentación OpenAPI / Consola:** `https://testyard.onrender.com/practice/api-docs`
**Mecanismo de aislamiento:** Encabezado HTTP `X-Sandbox` con identificador único de entorno (`SANDBOX_ID`).
**Toolshop (Practice Software Testing)**
**URL Web / UI:** `https://practicesoftwaretesting.com/`
**API Base URL:** `https://api.practicesoftwaretesting.com`
**Documentación Swagger:** `https://api.practicesoftwaretesting.com/api/documentation`

## 3. Objetivo de las pruebas

Diseñar, estructurar y ejecutar una suite automatizada de pruebas funcionales de API y de interfaz de usuario (UI) sobre **TestYard** y **Toolshop**, validando los contratos REST documentados, los flujos críticos de usuario y el manejo de errores, asegurando una ejecución reproducible tanto de forma local como en un pipeline de Integración Continua (CI) en GitHub Actions.

## 4. Alcance

### 4.1. Dentro del alcance

- Validación de **13 endpoints REST únicos** verificados en la documentación oficial de TestYard y Toolshop.
- Ejecución de un mínimo de **35 pruebas automatizadas** distribuidas en tres capas:
  - **Newman (API):** 15 pruebas (8 en TestYard y 7 en Toolshop).
  - **Playwright (API):** 10 pruebas (5 en TestYard y 5 en Toolshop).
  - **Playwright (UI):** 10 pruebas (5 en TestYard y 5 en Toolshop).
- Parametrización mediante variables de entorno (`.env` / `.env.example`) y secretos en GitHub Actions.
- Generación automática de reportes y evidencias de ejecución en cada `push` y `pull_request` hacia la rama `main`.

### 4.2. Fuera del alcance

- Pruebas de carga, estrés o rendimiento masivo (JMeter / k6).
- Pruebas de seguridad ofensiva o pentesting avanzado.
- Modificación o despliegue del código fuente de las aplicaciones bajo prueba.

## 5. Funcionalidades que serán probadas

### 5.1. Inventario de Endpoints Verificados (API)

| Aplicación | Método | Endpoint                | Descripción                             |
| :--------- | :----- | :---------------------- | :-------------------------------------- |
| TestYard   | GET    | `/api/users`            | Consultar listado de usuarios           |
| TestYard   | POST   | `/api/users`            | Crear un usuario                        |
| TestYard   | GET    | `/api/users/{id}`       | Consultar un usuario por ID             |
| TestYard   | PUT    | `/api/users/{id}`       | Actualizar datos de un usuario          |
| TestYard   | DELETE | `/api/users/{id}`       | Eliminar un usuario                     |
| TestYard   | GET    | `/api/products`         | Consultar listado de productos          |
| TestYard   | GET    | `/api/products/{id}`    | Consultar detalle de un producto por ID |
| TestYard   | POST   | `/api/orders`           | Crear una orden                         |
| TestYard   | GET    | `/api/orders/{id}`      | Consultar una orden creada por ID       |
| Toolshop   | GET    | `/products`             | Consultar listado de productos          |
| Toolshop   | GET    | `/products/{productId}` | Consultar detalle de un producto        |
| Toolshop   | GET    | `/categories`           | Consultar categorías de productos       |
| Toolshop   | GET    | `/brands`               | Consultar marcas de productos           |
| Toolshop   | POST   | `/users/login`          | Iniciar sesión                          |
| Toolshop   | GET    | `/users`                | Consultar usuarios registrados          |

### 5.2. Matriz Detallada de Casos de Prueba (35 pruebas)

#### Suite Newman — API Testing (15 pruebas)

**TestYard (8 pruebas — Header `X-Sandbox: {{sandbox_id}}`)**
|     ID     |       Método y Ruta        |                      Escenario de Prueba                       |   Tipo   | Código Esperado |
| :--------: | :------------------------: | :------------------------------------------------------------: | :------: | :-------------: |
| `NM-TY-01` |      `GET /api/users`      |       Listar todos los usuarios existentes en el sandbox       | Positivo |      `200`      |
| `NM-TY-02` |     `POST /api/users`      | Crear un nuevo usuario válido y guardar `user_id` en variable  | Positivo |      `201`      |
| `NM-TY-03` |  `GET /api/users/{{id}}`   |  Consultar el usuario recién creado mediante su ID encadenado  | Positivo |      `200`      |
| `NM-TY-04` |  `PUT /api/users/{{id}}`   |            Actualizar los datos del usuario creado             | Positivo |      `200`      |
| `NM-TY-05` | `DELETE /api/users/{{id}}` |              Eliminar el usuario de prueba creado              | Positivo |  `200` / `204`  |
| `NM-TY-06` | `GET /api/users/99999999`  |            Consultar un usuario con ID inexistente             | Negativo |      `404`      |
| `NM-TY-07` |     `POST /api/users`      |    Intentar crear usuario con payload incompleto o inválido    | Negativo |  `400` / `422`  |
| `NM-TY-08` |    `POST /api/orders  `    | Crear una nueva orden válida en TestYard y verificar respuesta | Positivo |      `201`      |

**Toolshop (7 pruebas)**
|     ID     |         Método y Ruta         |                        Escenario de Prueba                         |      Tipo       |            Código Esperado             |
| :--------: | :---------------------------: | :----------------------------------------------------------------: | :-------------: | :------------------------------------: |
| `NM-TS-01` |        `GET /products`        |  Obtener el catálogo completo de productos y capturar `productId`  |    Positivo     |                 `200`                  |
| `NM-TS-02` | `GET /products/{{productId}}` |         Consultar detalle de un producto específico por ID         |    Positivo     |                 `200`                  |
| `NM-TS-03` |       `GET /categories`       |        Listar todas las categorías disponibles en la tienda        |    Positivo     |                 `200`                  |
| `NM-TS-04` |         `GET /brands`         |          Listar todas las marcas disponibles en la tienda          |    Positivo     |                 `200`                  |
| `NM-TS-05` |      `POST /users/login`      | Iniciar sesión con credenciales válidas y almacenar `access_token` |    Positivo     |                 `200`                  |
| `NM-TS-06` |         `GET /users`          |    Consultar usuarios registrados utilizando el token obtenido     | Positivo / Auth | `200` (o `401/403` si rol no es admin) |
| `NM-TS-07` |      `POST /users/login`      |         Intentar iniciar sesión con contraseña incorrecta          |    Negativo     |                 `401`                  |

#### Suite Playwright API — Pruebas de Contrato y CRUD (10 pruebas)

**TestYard (5 pruebas)**
|       ID       |               Método y Ruta               |                         Escenario de Prueba                          |   Tipo   |   Código Esperado    |
| :------------: | :---------------------------------------: | :------------------------------------------------------------------: | :------: | :------------------: |
| `PW-API-TY-01` |            `GET /api/products`            |        Validar esquema y estructura del listado de productos         | Positivo |        `200`         |
| `PW-API-TY-02` |         `GET /api/products/{id}`          |         Consultar un producto existente obtenido del listado         | Positivo |        `200`         |
| `PW-API-TY-03` | `POST /api/orders + GET /api/orders/{id}` |     Crear orden con datos dinámicos y consultar la orden creada      | Positivo | `201 (o 200) -> 200` |
| `PW-API-TY-04` |           `PUT /api/users/{id}`           |          Intentar actualizar un usuario con ID inexistente           | Negativo |        `404`         |
| `PW-API-TY-05` |            `POST /api/orders`             | Enviar cuerpo vacío o datos inválidos al crear orden (caso negativo) | Negativo |    `400` / `422`     |

**Toolshop (5 pruebas)**
|       ID       |        Método y Ruta        |                           Escenario de Prueba                            |   Tipo   | Código Esperado |
| :------------: | :-------------------------: | :----------------------------------------------------------------------: | :------: | :-------------: |
| `PW-API-TS-01` |       `GET /products`       |  Verificar paginación, estructura JSON y precios numéricos en catálogo   | Positivo |      `200`      |
| `PW-API-TS-02` | `GET /products/{productId}` |                  Consultar producto con ID inexistente                   | Negativo |      `404`      |
| `PW-API-TS-03` |      `GET /categories`      | Validar estructura de árbol/listado de categorías (`id`, `name`, `slug`) | Positivo |      `200`      |
| `PW-API-TS-04` |        `GET /brands`        |                 Validar listado de marcas (`id`, `name`)                 | Positivo |      `200`      |
| `PW-API-TS-05` |        `GET /users`         |   Consultar listado de usuarios sin enviar encabezado `Authorization`    | Negativo |      `401`      |

#### Suite Playwright UI — Pruebas End-to-End con POM (10 pruebas)

#### Suite Playwright UI — TestYard (`tests/ui/testyard-ui.spec.js`)

| ID            | Flujo / Módulo UI        | Escenario de Prueba                                                                  |   Tipo   |
| :------------ | :----------------------- | :----------------------------------------------------------------------------------- | :------: |
| `PW-UI-TY-01` | Página principal         | Abrir página principal y verificar que la página sea visible                         | Positivo |
| `PW-UI-TY-02` | Formulario               | Completar formulario y verificar que los datos queden ingresados correctamente       | Positivo |
| `PW-UI-TY-03` | Validación de formulario | Enviar formulario vacío y verificar que aparezcan los mensajes de validación         | Negativo |
| `PW-UI-TY-04` | Dropdown                 | Interactuar con dropdown y verificar que la opción quede seleccionada                | Positivo |
| `PW-UI-TY-05` | Contenido dinámico       | Validar contenido dinámico y verificar que el elemento sea visible después de cargar | Positivo |

#### Suite Playwright UI — Toolshop (`tests/ui/toolshop-ui.spec.js`)

| ID            | Flujo / Módulo UI    | Escenario de Prueba                                                                  |   Tipo   |
| :------------ | :------------------- | :----------------------------------------------------------------------------------- | :------: |
| `PW-UI-TS-01` | Página principal     | Abrir página principal y verificar que el catálogo sea visible                       | Positivo |
| `PW-UI-TS-02` | Búsqueda de producto | Buscar un producto y verificar los resultados correspondientes                       | Positivo |
| `PW-UI-TS-03` | Filtro por categoría | Filtrar por categoría y verificar que se muestren los productos filtrados            | Positivo |
| `PW-UI-TS-04` | Inicio de sesión     | Iniciar sesión correctamente y verificar el acceso exitoso                           | Positivo |
| `PW-UI-TS-05` | Login inválido       | Intentar iniciar sesión con credenciales incorrectas y verificar el mensaje de error | Negativo |


## 6. Herramientas utilizadas

- **Runtime y Lenguaje:** Node.js (ES Modules).
- **Automatización API (Colecciones):** Postman y **Newman CLI** (con reportes HTML/CLI).
- **Automatización API y UI (Código):** **Playwright Test** (`@playwright/test`) utilizando `request` fixture para API y patrón **Page Object Model (POM)** para UI.
- **Control de Versiones e Integración Continua:** Git, GitHub y **GitHub Actions** (`.github/workflows`).
- **Gestión de Configuración:** `dotenv` y variables de entorno de Postman/Newman.

## 7. Tipos de pruebas

1. **Pruebas de Contrato y Validación de Esquema API (Positivas):** Verificación de códigos de estado HTTP (`200`, `201`, `204`), estructura de respuestas JSON, tipos de datos y encadenamiento dinámico de variables (`user_id`, `productId`, `access_token`).
2. **Pruebas Negativas y Manejo de Errores:** Validación de respuestas ante IDs incompletos o inexistentes (`404`), cuerpos de petición inválidos (`400` / `422`), credenciales incorrectas (`401`) y consultas sin token de autorización (`401` / `403`).
3. **Pruebas Funcionales End-to-End (UI):** Simulación de flujos reales de navegación en navegador Chromium headless aplicando esperas explícitas y aserciones sobre el DOM.
4. **Pruebas de Regresión Automatizadas (CI):** Ejecución integral de las 35 pruebas ante cambios en el repositorio mediante GitHub Actions.

## 8. Criterios de aceptación

- **Cobertura mínima cumplida:** El repositorio cuenta con al menos **35 pruebas ejecutables** (15 Newman, 10 Playwright API y 10 Playwright UI) sin casos vacíos ni aserciones triviales.
- **Independencia y limpieza de datos:** Las pruebas en TestYard utilizan `X-Sandbox` y eliminan los recursos creados cuando aplica, permitiendo ejecuciones repetidas sin colisiones.
- **Fidelidad al contrato real:** Las pruebas reflejan exactamente los contratos documentados en OpenAPI/Swagger. Si un endpoint del servidor presenta fallos reales o restricciones documentadas (como permisos de rol en `GET /users`), la prueba se mantiene fiel al contrato y el hallazgo se documenta en lugar de ocultarse.
- **Integración Continua operativa:** El workflow de GitHub Actions se dispara automáticamente en `push` y `pull_request` a `main`, ejecuta las tres suites y adjunta los reportes HTML/trazas como artefactos descargables.
- **Seguridad de credenciales:** Ningún secreto, token o `SANDBOX_ID` personal está quemado en el código fuente; se gestionan mediante `.env.example` y GitHub Secrets.

## 9. Riesgos y limitaciones

| Riesgo / Limitación                                                                                                                                               | Impacto | Estrategia de Mitigación                                                                                                                                                     |
| :---------------------------------------------------------------------------------------------------------------------------------------------------------------- | :-----: | :--------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| **Arranque en frío (Cold Start) de TestYard en Render:** Al estar alojado en un plan gratuito, la primera petición tras inactividad puede tardar varios segundos. |  Medio  | Configurar timeouts adecuados en Newman (`--timeout-request`) y Playwright (`timeout`), además de realizar una petición inicial de calentamiento si es necesario.            |
| **Restricciones de permisos en `GET /users` (Toolshop):** El endpoint puede exigir rol de administrador (`401`/`403`) si se usa una cuenta de cliente estándar.   |  Bajo   | Validar el rol de la cuenta demo en Swagger; si no tiene permisos de administrador, evaluar el caso como prueba de control de acceso o usar credenciales admin documentadas. |
| **Datos compartidos en entornos públicos (Toolshop):** Otros usuarios pueden modificar o crear registros simultáneamente en el catálogo público.                  |  Medio  | No depender de IDs fijos en Toolshop; obtener dinámicamente el `productId` desde `GET /products` antes de consultar su detalle.                                              |
| **Inestabilidad temporal de red o servicios externos en CI:** Caídas momentáneas de los servidores de práctica durante la ejecución en GitHub Actions.            |  Medio  | Habilitar reintentos controlados (`retries: 1` en CI para Playwright UI) y conservar capturas de pantalla, videos y trazas en caso de fallo.                                 |
