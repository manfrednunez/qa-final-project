# Matriz de Casos de Prueba (`TEST_CASES.md`)

**Proyecto:** QA Automation – Proyecto Final (`qa-final-project`)  
**Autor:** Manfred Núñez Alvarado  
**Total de casos automatizados:** 35

---

## 1. Estructura de los Casos de Prueba

| Campo               | Descripción            |
| :------------------ | :--------------------- |
| **Test ID**         | Identificador único    |
| **Application**     | Aplicación bajo prueba |
| **Test Name**       | Nombre del escenario   |
| **Preconditions**   | Condiciones previas    |
| **Test Steps**      | Pasos para ejecutar    |
| **Expected Result** | Resultado esperado     |
| **Actual Result**   | Resultado obtenido     |
| **Status**          | Pass / Fail            |

---

## 2. Casos de Prueba – Postman / Newman (15 casos)

### 2.1 TestYard API

| Test ID    | Application | Test Name                                    | Preconditions                                           | Test Steps                                                        | Expected Result                                                | Actual Result                                                | Status |
| :--------- | :---------- | :------------------------------------------- | :------------------------------------------------------ | :---------------------------------------------------------------- | :------------------------------------------------------------- | :----------------------------------------------------------- | :----- |
| `PM-TY-01` | TestYard    | Listar productos disponibles en el sandbox   | Sandbox activo (`TESTYARD_SANDBOX_ID`) y API disponible | Enviar petición `GET /api/products`                               | Código HTTP `200 OK` y respuesta JSON con arreglo de productos | Respondió `200 OK` con listado de productos válido           | Pass   |
| `PM-TY-02` | TestYard    | Consultar detalle de producto existente      | Al menos un producto registrado en el sandbox           | Obtener un ID válido y enviar `GET /api/products/{id}`            | Código HTTP `200 OK` con los datos del producto solicitado     | Respondió `200 OK` con coincidencia exacta de ID y atributos | Pass   |
| `PM-TY-03` | TestYard    | Consultar producto con ID inexistente        | API de TestYard disponible                              | Enviar petición `GET /api/products/id-inexistente`                | Código HTTP `404 Not Found` y mensaje de error                 | Respondió `404 Not Found`                                    | Pass   |
| `PM-TY-04` | TestYard    | Crear una nueva orden con producto en stock  | Producto con inventario disponible (`stock > 0`)        | Seleccionar producto en stock y enviar `POST /api/orders`         | Código HTTP `201 Created` o `200 OK` con `orderId` generado    | Orden creada correctamente con código exitoso                | Pass   |
| `PM-TY-05` | TestYard    | Consultar orden creada previamente           | Orden existente creada en el paso anterior              | Enviar petición `GET /api/orders/{id}` con el ID generado         | Código HTTP `200 OK` con los detalles de la orden              | Respondió `200 OK` con los datos persistidos                 | Pass   |
| `PM-TY-06` | TestYard    | Crear orden con cuerpo inválido o incompleto | Sandbox activo en TestYard                              | Enviar `POST /api/orders` con payload vacío o inválido            | Código HTTP `400 Bad Request` o `422 Unprocessable Entity`     | Respondió con código de error de validación esperado         | Pass   |
| `PM-TY-07` | TestYard    | Consultar listado de usuarios                | Sandbox activo en TestYard                              | Enviar petición `GET /api/users`                                  | Código HTTP `200 OK` y estructura JSON de usuarios             | Respondió `200 OK` con listado de usuarios                   | Pass   |
| `PM-TY-08` | TestYard    | Actualizar usuario con ID inexistente        | ID de usuario no registrado                             | Enviar `PUT /api/users/id-inexistente` con datos de actualización | Código HTTP `404 Not Found`                                    | Respondió `404 Not Found`                                    | Pass   |

### 2.2 Toolshop API

| Test ID    | Application | Test Name                                    | Preconditions                           | Test Steps                                             | Expected Result                                                       | Actual Result                                                  | Status |
| :--------- | :---------- | :------------------------------------------- | :-------------------------------------- | :----------------------------------------------------- | :-------------------------------------------------------------------- | :------------------------------------------------------------- | :----- |
| `PM-TS-01` | Toolshop    | Obtener listado paginado de productos        | API de Toolshop disponible              | Enviar petición `GET /products`                        | Código HTTP `200 OK` con metadatos de paginación y lista de productos | Respondió `200 OK` con estructura paginada y precios numéricos | Pass   |
| `PM-TS-02` | Toolshop    | Consultar producto existente por ID          | Catálogo con productos disponibles      | Obtener ID válido y enviar `GET /products/{productId}` | Código HTTP `200 OK` con detalle completo del producto                | Respondió `200 OK` con marca, categoría y precio               | Pass   |
| `PM-TS-03` | Toolshop    | Consultar producto con ID inexistente        | API de Toolshop disponible              | Enviar petición `GET /products/id-inexistente`         | Código HTTP `404 Not Found`                                           | Respondió `404 Not Found`                                      | Pass   |
| `PM-TS-04` | Toolshop    | Obtener catálogo de categorías               | API de Toolshop disponible              | Enviar petición `GET /categories`                      | Código HTTP `200 OK` con campos `id`, `name` y `slug`                 | Respondió `200 OK` con estructura de categorías válida         | Pass   |
| `PM-TS-05` | Toolshop    | Obtener catálogo de marcas                   | API de Toolshop disponible              | Enviar petición `GET /brands`                          | Código HTTP `200 OK` con campos `id` y `name`                         | Respondió `200 OK` con listado de marcas válido                | Pass   |
| `PM-TS-06` | Toolshop    | Iniciar sesión con credenciales válidas      | Usuario válido registrado en Toolshop   | Enviar `POST /users/login` con credenciales válidas    | Código HTTP `200 OK` y retorno de `access_token`                      | Autenticación exitosa con token retornado                      | Pass   |
| `PM-TS-07` | Toolshop    | Consultar usuarios sin token de autorización | Petición sin encabezado `Authorization` | Enviar `GET /users` sin token                          | Código HTTP `401 Unauthorized`                                        | Respondió `401 Unauthorized`                                   | Pass   |

---

## 3. Casos de Prueba – Playwright API (10 casos)

### 3.1 TestYard API (`tests/api/testyard-api.spec.js`)

| Test ID        | Application | Test Name                                               | Preconditions                          | Test Steps                                                                                  | Expected Result                                                        | Actual Result                                      | Status |
| :------------- | :---------- | :------------------------------------------------------ | :------------------------------------- | :------------------------------------------------------------------------------------------ | :--------------------------------------------------------------------- | :------------------------------------------------- | :----- |
| `PW-API-TY-01` | TestYard    | Validar esquema y estructura del listado de productos   | Sandbox activo (`TESTYARD_SANDBOX_ID`) | Enviar `GET /api/products` y validar propiedades del JSON                                   | Código `200` y arreglo con campos `id`, `name`, `price`, `stock`       | Esquema y código `200` validados correctamente     | Pass   |
| `PW-API-TY-02` | TestYard    | Consultar producto existente por ID                     | Producto existente en el catálogo      | Obtener primer ID de `/api/products` y consultar `GET /api/products/{id}`                   | Código `200` y coincidencia del ID solicitado                          | Producto consultado correctamente con código `200` | Pass   |
| `PW-API-TY-03` | TestYard    | Crear y consultar orden con selección dinámica de stock | Producto disponible con `stock > 0`    | Filtrar producto con inventario, ejecutar `POST /api/orders` y luego `GET /api/orders/{id}` | Creación exitosa (`200`/`201`) y consulta `200` con datos consistentes | Orden creada y verificada exitosamente             | Pass   |
| `PW-API-TY-04` | TestYard    | Actualizar usuario con ID inexistente                   | ID inexistente en el sistema           | Enviar `PUT /api/users/{id}` con cuerpo válido                                              | Código HTTP `404 Not Found`                                            | Respondió `404 Not Found`                          | Pass   |
| `PW-API-TY-05` | TestYard    | Enviar orden con cuerpo inválido (Negativo)             | Sandbox activo en TestYard             | Enviar `POST /api/orders` con datos inválidos                                               | Código HTTP `400` o `422`                                              | Respondió con código de error `400`/`422`          | Pass   |

### 3.2 Toolshop API (`tests/api/toolshop-api.spec.js`)

| Test ID        | Application | Test Name                                                      | Preconditions                           | Test Steps                                                               | Expected Result                                                     | Actual Result                                     | Status |
| :------------- | :---------- | :------------------------------------------------------------- | :-------------------------------------- | :----------------------------------------------------------------------- | :------------------------------------------------------------------ | :------------------------------------------------ | :----- |
| `PW-API-TS-01` | Toolshop    | Paginación, estructura JSON y precios numéricos en `/products` | API de Toolshop disponible              | Enviar `GET /products` y verificar paginación y tipo numérico de `price` | Código `200`, estructura paginada y `price` de tipo `number`        | Validación exitosa de estructura y tipos de datos | Pass   |
| `PW-API-TS-02` | Toolshop    | Consultar producto con ID inexistente                          | ID no existente en Toolshop             | Enviar `GET /products/{productId}` con ID inválido                       | Código HTTP `404 Not Found`                                         | Respondió `404 Not Found`                         | Pass   |
| `PW-API-TS-03` | Toolshop    | Validar estructura de categorías (`id`, `name`, `slug`)        | API de Toolshop disponible              | Enviar `GET /categories` y recorrer el listado                           | Código `200` y presencia de `id`, `name` y `slug` en cada categoría | Estructura de categorías validada correctamente   | Pass   |
| `PW-API-TS-04` | Toolshop    | Validar listado de marcas (`id`, `name`)                       | API de Toolshop disponible              | Enviar `GET /brands` y verificar propiedades                             | Código `200` y presencia de `id` y `name` en cada marca             | Listado de marcas validado correctamente          | Pass   |
| `PW-API-TS-05` | Toolshop    | Consultar `/users` sin encabezado `Authorization`              | Solicitud sin cabecera de autenticación | Enviar `GET /users` sin token                                            | Código HTTP `401 Unauthorized`                                      | Respondió `401 Unauthorized`                      | Pass   |

---

## 4. Casos de Prueba – Playwright UI (10 casos)

### 4.1 TestYard UI (`tests/ui/testyard-ui.spec.js`)

| Test ID       | Application | Test Name                                                    | Preconditions                             | Test Steps                                                                    | Expected Result                                    | Actual Result                                       | Status |
| :------------ | :---------- | :----------------------------------------------------------- | :---------------------------------------- | :---------------------------------------------------------------------------- | :------------------------------------------------- | :-------------------------------------------------- | :----- |
| `PW-UI-TY-01` | TestYard    | Abrir página principal y verificar que la página sea visible | Aplicación TestYard disponible            | Navegar a `BASE_URL_TESTYARD` y comprobar visibilidad del contenido principal | Página cargada y elementos principales visibles    | Página principal renderizada y visible              | Pass   |
| `PW-UI-TY-02` | TestYard    | Completar formulario y verificar datos ingresados            | Página principal de TestYard cargada      | Ingresar datos válidos en los campos del formulario                           | Los campos conservan los valores ingresados        | Datos ingresados y verificados correctamente        | Pass   |
| `PW-UI-TY-03` | TestYard    | Enviar formulario vacío y verificar mensajes de validación   | Formulario visible sin datos completados  | Hacer clic en enviar sin rellenar campos obligatorios                         | Se muestran mensajes de validación obligatoria     | Mensajes de validación visibles en pantalla         | Pass   |
| `PW-UI-TY-04` | TestYard    | Interactuar con dropdown y verificar opción seleccionada     | Elemento `select` disponible en la página | Seleccionar una opción de la lista desplegable                                | La opción elegida queda seleccionada en el control | Opción seleccionada verificada correctamente        | Pass   |
| `PW-UI-TY-05` | TestYard    | Validar contenido dinámico después de cargar                 | Sección dinámica disponible en TestYard   | Activar la carga dinámica y esperar renderización                             | El elemento dinámico aparece visible tras la carga | Elemento dinámico visible tras completarse la carga | Pass   |

### 4.2 Toolshop UI (`tests/ui/toolshop-ui.spec.js`)

> **Nota:** En ejecución local los 5 escenarios pasan correctamente. En GitHub Actions, la aplicación presenta una pantalla de verificación de seguridad de Cloudflare (`Performing security verification`) que bloquea el acceso de los *runners* de CI al catálogo y formularios.

| Test ID       | Application | Test Name                                                      | Preconditions                                       | Test Steps                                                     | Expected Result                                          | Actual Result                                  | Status                   |
| :------------ | :---------- | :------------------------------------------------------------- | :-------------------------------------------------- | :------------------------------------------------------------- | :------------------------------------------------------- | :--------------------------------------------- | :----------------------- |
| `PW-UI-TS-01` | Toolshop    | Abrir página principal y verificar que el catálogo sea visible | Aplicación Toolshop disponible sin bloqueo anti-bot | Navegar a `BASE_URL_UI` y esperar listado de productos         | Títulos de productos visibles en el catálogo             | Pass en local / Bloqueado por Cloudflare en CI | Pass (Local) / Fail (CI) |
| `PW-UI-TS-02` | Toolshop    | Buscar un producto y verificar resultados correspondientes     | Página principal de Toolshop cargada                | Ingresar `Hammer` en el buscador y ejecutar búsqueda           | Mostrar productos relacionados con `Hammer`              | Pass en local / Bloqueado por Cloudflare en CI | Pass (Local) / Fail (CI) |
| `PW-UI-TS-03` | Toolshop    | Filtrar por categoría y verificar productos filtrados          | Catálogo principal de Toolshop cargado              | Seleccionar el filtro de categoría `Hand Tools`                | Mostrar productos pertenecientes a la categoría filtrada | Pass en local / Bloqueado por Cloudflare en CI | Pass (Local) / Fail (CI) |
| `PW-UI-TS-04` | Toolshop    | Iniciar sesión correctamente y verificar acceso exitoso        | Usuario válido disponible en Toolshop               | Ir a `/auth/login`, ingresar credenciales válidas y enviar     | Redirección exitosa a la vista `/account`                | Pass en local / Bloqueado por Cloudflare en CI | Pass (Local) / Fail (CI) |
| `PW-UI-TS-05` | Toolshop    | Login inválido muestra mensaje de error                        | Página de inicio de sesión cargada                  | Ingresar credenciales inválidas y hacer clic en iniciar sesión | Mostrar mensaje de error de autenticación                | Pass en local / Bloqueado por Cloudflare en CI | Pass (Local) / Fail (CI) |