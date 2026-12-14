# Matriz de Casos de Prueba (`TEST_CASES.md`)

**Proyecto:** QA Automation – Proyecto Final (`qa-final-project`)  
**Autor:** Manfred Núñez Alvarado  
**Total de casos automatizados:** 35

**Referencia:** ejecución inicial exitosa y reejecución confirmada en GitHub Actions, rama `experiment/firefox`. Los resultados de esta matriz corresponden a CI con Firefox; la ejecución en `main` queda pendiente de confirmación.

**Precondiciones generales:** dependencias instaladas, conexión a Internet, sandbox autorizado y Firefox instalado para UI.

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

| Test ID    | Application | Test Name                          | Preconditions              | Test Steps                            | Expected Result           | Actual Result       | Status |
| ---------- | ----------- | ---------------------------------- | -------------------------- | ------------------------------------- | ------------------------- | ------------------- | ------ |
| `NM-TY-01` | TestYard    | Listar usuarios                    | Sandbox válido             | GET `/api/users`                      | 200; lista de usuarios    | 200; lista validada | Pass   |
| `NM-TY-02` | TestYard    | Crear usuario                      | Datos válidos              | POST `/api/users`                     | 201                       | 201 Created         | Pass   |
| `NM-TY-03` | TestYard    | Consultar usuario creado           | Usuario creado en NM-TY-02 | GET `/api/users/{id}`                 | 200; ID coincide          | 200; ID validado    | Pass   |
| `NM-TY-04` | TestYard    | Actualizar usuario                 | Usuario creado             | PUT `/api/users/{id}`                 | 200                       | 200 OK              | Pass   |
| `NM-TY-05` | TestYard    | Eliminar usuario                   | Usuario creado             | DELETE `/api/users/{id}`              | 200 o 204                 | 204 No Content      | Pass   |
| `NM-TY-06` | TestYard    | Consultar usuario inexistente      | ID inexistente             | GET `/api/users/99999999`             | 404                       | 404 Not Found       | Pass   |
| `NM-TY-07` | TestYard    | Crear usuario con payload inválido | Datos inválidos            | POST `/api/users` con cuerpo inválido | 400 o 422                 | 400 Bad Request     | Pass   |
| `NM-TY-08` | TestYard    | Crear orden                        | Producto disponible        | POST `/api/orders`                    | 200 o 201; respuesta JSON | 201; JSON validado  | Pass   |

### 2.2 Toolshop API

| Test ID    | Application | Test Name           | Preconditions           | Test Steps           | Expected Result                  | Actual Result         | Status |
| ---------- | ----------- | ------------------- | ----------------------- | -------------------- | -------------------------------- | --------------------- | ------ |
| `NM-TS-01` | Toolshop    | Listar productos    | API disponible          | GET `/products`      | 200; lista no vacía              | 200; lista validada   | Pass   |
| `NM-TS-02` | Toolshop    | Detalle de producto | ID existente            | GET `/products/{id}` | 200; ID coincide                 | 200; ID validado      | Pass   |
| `NM-TS-03` | Toolshop    | Listar categorías   | API disponible          | GET `/categories`    | 200; arreglo de categorías       | 200; arreglo validado | Pass   |
| `NM-TS-04` | Toolshop    | Listar marcas       | API disponible          | GET `/brands`        | 200; arreglo de marcas           | 200; arreglo validado | Pass   |
| `NM-TS-05` | Toolshop    | Login válido        | Credenciales válidas    | POST `/users/login`  | 200; token de acceso             | 200; token validado   | Pass   |
| `NM-TS-06` | Toolshop    | Consultar usuarios  | Autenticación según rol | GET `/users`         | 200 (Admin) o 401/403 (Customer) | 403 Forbidden         | Pass   |
| `NM-TS-07` | Toolshop    | Login inválido      | Credenciales inválidas  | POST `/users/login`  | 401                              | 401 Unauthorized      | Pass   |

---

## 3. Casos de Prueba – Playwright API (10 casos)

### 3.1 TestYard API (`tests/api/testyard-api.spec.js`)

| Test ID        | Application | Test Name                                               | Preconditions                          | Test Steps                                                                                                       | Expected Result                                                    | Actual Result                                      | Status |
| :------------- | :---------- | :------------------------------------------------------ | :------------------------------------- | :--------------------------------------------------------------------------------------------------------------- | :----------------------------------------------------------------- | :------------------------------------------------- | :----- |
| `PW-API-TY-01` | TestYard    | Validar esquema y estructura del listado de productos   | Sandbox activo (`TESTYARD_SANDBOX_ID`) | Enviar `GET /api/products` y validar propiedades del JSON                                                        | Código `200` y arreglo; campos `id` y `name` si contiene elementos | Esquema y código `200` validados correctamente     | Pass   |
| `PW-API-TY-02` | TestYard    | Consultar producto existente por ID                     | Producto existente en el catálogo      | Obtener primer ID de `/api/products` y consultar `GET /api/products/{id}`                                        | Código `200` y coincidencia del ID solicitado                      | Producto consultado correctamente con código `200` | Pass   |
| `PW-API-TY-03` | TestYard    | Crear y consultar orden con selección dinámica de stock | Producto disponible con `stock > 0`    | Filtrar producto con inventario, ejecutar `POST /api/orders` y consultar `GET /api/orders/{id}` si se obtiene ID | Creación exitosa (`200`/`201`) y consulta `200` si se obtiene ID   | Prueba de creación y consulta condicional exitosa  | Pass   |
| `PW-API-TY-04` | TestYard    | Actualizar usuario con ID inexistente                   | ID inexistente en el sistema           | Enviar `PUT /api/users/{id}` con cuerpo válido                                                                   | Código HTTP `404 Not Found`                                        | Respondió `404 Not Found`                          | Pass   |
| `PW-API-TY-05` | TestYard    | Enviar orden con cuerpo inválido (Negativo)             | Sandbox activo en TestYard             | Enviar `POST /api/orders` con datos inválidos                                                                    | Código HTTP `400` o `422`                                          | Respondió con código de error `400`/`422`          | Pass   |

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

| Test ID       | Application | Test Name                                                    | Preconditions                             | Test Steps                                                                                | Expected Result                                    | Actual Result                                       | Status |
| :------------ | :---------- | :----------------------------------------------------------- | :---------------------------------------- | :---------------------------------------------------------------------------------------- | :------------------------------------------------- | :-------------------------------------------------- | :----- |
| `PW-UI-TY-01` | TestYard    | Abrir página principal y verificar que la página sea visible | Aplicación TestYard disponible            | Navegar a la página principal de TestYard y comprobar visibilidad del contenido principal | Página cargada y elementos principales visibles    | Página principal renderizada y visible              | Pass   |
| `PW-UI-TY-02` | TestYard    | Completar formulario y verificar datos ingresados            | Página principal de TestYard cargada      | Ingresar datos válidos en los campos del formulario                                       | Los campos conservan los valores ingresados        | Datos ingresados y verificados correctamente        | Pass   |
| `PW-UI-TY-03` | TestYard    | Enviar formulario vacío y verificar mensajes de validación   | Formulario visible sin datos completados  | Hacer clic en enviar sin rellenar campos obligatorios                                     | Se muestran mensajes de validación obligatoria     | Mensajes de validación visibles en pantalla         | Pass   |
| `PW-UI-TY-04` | TestYard    | Interactuar con dropdown y verificar opción seleccionada     | Elemento `select` disponible en la página | Seleccionar una opción de la lista desplegable                                            | La opción elegida queda seleccionada en el control | Opción seleccionada verificada correctamente        | Pass   |
| `PW-UI-TY-05` | TestYard    | Validar contenido dinámico después de cargar                 | Sección dinámica disponible en TestYard   | Activar la carga dinámica y esperar renderización                                         | El elemento dinámico aparece visible tras la carga | Elemento dinámico visible tras completarse la carga | Pass   |

### 4.2 Toolshop UI (`tests/ui/toolshop-ui.spec.js`)

Los cinco escenarios finalizaron exitosamente en CI con Firefox. Los bloqueos históricos observados con Chromium se documentan al final.

| Test ID       | Application | Test Name                                   | Preconditions         | Test Steps                                          | Expected Result                            | Actual Result                       | Status |
| ------------- | ----------- | ------------------------------------------- | --------------------- | --------------------------------------------------- | ------------------------------------------ | ----------------------------------- | ------ |
| `PW-UI-TS-01` | Toolshop    | Abrir página principal y verificar catálogo | Aplicación disponible | Abrir página principal; verificar primer título     | Primer título de producto visible          | Catálogo visible                    | Pass   |
| `PW-UI-TS-02` | Toolshop    | Buscar un producto                          | Buscador disponible   | Buscar `Hammer`; verificar primer título            | Primer título contiene Hammer              | Resultado esperado visible          | Pass   |
| `PW-UI-TS-03` | Toolshop    | Filtrar por categoría                       | Filtro disponible     | Seleccionar `Hand Tools`; verificar primer producto | Primer producto visible después del filtro | Producto visible después del filtro | Pass   |
| `PW-UI-TS-04` | Toolshop    | Iniciar sesión correctamente                | Cuenta demo válida    | Abrir login; ingresar credenciales válidas y enviar | Acceso a `/account`                        | Acceso exitoso                      | Pass   |
| `PW-UI-TS-05` | Toolshop    | Login inválido muestra mensaje de error     | Formulario disponible | Ingresar credenciales inválidas y enviar            | Mensaje de error visible                   | Mensaje de error visible            | Pass   |

---

## 5. Resumen de resultados

| Módulo                    | Ejecutadas |   Pass |  Fail |
| ------------------------- | ---------: | -----: | ----: |
| Newman – TestYard         |          8 |      8 |     0 |
| Newman – Toolshop         |          7 |      7 |     0 |
| Playwright API – TestYard |          5 |      5 |     0 |
| Playwright API – Toolshop |          5 |      5 |     0 |
| Playwright UI – TestYard  |          5 |      5 |     0 |
| Playwright UI – Toolshop  |          5 |      5 |     0 |
| **Total**                 |     **35** | **35** | **0** |

**Éxito en CI con Firefox: 100 %.**

Newman: 15 solicitudes, 15 scripts y 23 aserciones sin fallos; duración de 4,5 segundos. Playwright: 20 pruebas aprobadas en 16,6 segundos. Los tiempos corresponden a la primera ejecución experimental exitosa.

## 6. Limitaciones y evidencias

En ejecuciones anteriores con Chromium se observaron desafíos de seguridad de Cloudflare que afectaron los cinco casos UI de Toolshop. La evaluación de compatibilidad con Firefox obtuvo dos ejecuciones exitosas sin omitir casos ni modificar aserciones. Esto no demuestra que Chromium fuera la única causa del bloqueo. Se conserva el mecanismo de detección de desafíos de seguridad y el antecedente como evidencia histórica. Las aplicaciones externas y sus datos de prueba pueden afectar futuras ejecuciones.

Consultar los reportes en [GitHub Actions](https://github.com/manfrednunez/qa-final-project/actions) y las evidencias del repositorio. Los resultados de la rama principal deberán confirmarse tras integrar la configuración final.
