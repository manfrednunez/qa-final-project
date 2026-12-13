# qa-final-project

## QA Automation – Proyecto Final

### 1. Descripción del proyecto

Este proyecto tiene como objetivo implementar una solución de automatización de pruebas de software, integrando pruebas de servicios REST API, pruebas de interfaz gráfica (UI) y un pipeline de integración continua mediante GitHub Actions.

La automatización se desarrolla sobre dos aplicaciones de práctica, utilizando escenarios positivos y negativos para validar diferentes funcionalidades y comportamientos esperados.

**Autor:** Manfred Núñez Alvarado

---

### 2. Aplicaciones bajo prueba

| Aplicación                           | URL                                      |
| :----------------------------------- | :--------------------------------------- |
| TestYard                             | https://testyard.onrender.com/           |
| Practice Software Testing (Toolshop) | https://practicesoftwaretesting.com/     |
| Toolshop API                         | https://api.practicesoftwaretesting.com/ |

---

### 3. Tecnologías utilizadas

* JavaScript.
* Node.js.
* Postman.
* Newman.
* Playwright.
* Page Object Model (POM).
* Git y GitHub.
* GitHub Actions.
* Reportes HTML y JUnit XML.

---

### 4. Alcance de las pruebas

El proyecto cuenta con 35 casos de prueba automatizados, distribuidos de la siguiente manera:

| Módulo           | TestYard | Toolshop | Total  |
| :--------------- | :------: | :------: | :----: |
| Postman / Newman |    8     |    7     |   15   |
| Playwright API   |    5     |    5     |   10   |
| Playwright UI    |    5     |    5     |   10   |
| **Total**        |  **18**  |  **17**  | **35** |

#### Pruebas API

Se incluyen validaciones relacionadas con:

* Consulta de productos.
* Consulta de recursos existentes e inexistentes.
* Creación y consulta de órdenes.
* Validación de estructuras JSON.
* Validación de códigos de estado HTTP.
* Consulta de categorías y marcas.
* Validación de solicitudes sin autorización.
* Validación de solicitudes con datos incorrectos.

#### Pruebas UI

Se incluyen escenarios relacionados con:

* Visualización de páginas principales.
* Interacción con formularios.
* Validación de campos obligatorios.
* Selección de opciones mediante listas desplegables.
* Visualización de contenido dinámico.
* Búsqueda de productos.
* Filtrado por categorías.
* Inicio de sesión válido e inválido.

Las pruebas UI utilizan el patrón Page Object Model para separar los elementos y acciones de las páginas de la lógica de los casos de prueba, facilitando su mantenimiento y reutilización.

---

### 5. Estructura del proyecto

```text
qa-final-project/
├── .github/
│   └── workflows/
│       └── ci.yml
├── pages/
├── postman/
│   ├── collections/
│   └── environments/
├── tests/
│   ├── api/
│   │   ├── testyard-api.spec.js
│   │   └── toolshop-api.spec.js
│   ├── ui/
│   │   ├── testyard-ui.spec.js
│   │   └── toolshop-ui.spec.js
│   └── utils/
│       └── cloudflareGuard.js
├── reports/
├── evidencias/
├── package.json
├── package-lock.json
├── playwright.config.js
├── TEST_PLAN.md
├── TEST_CASES.md
└── README.md
```

---

### 6. Requisitos previos

Para ejecutar el proyecto localmente se requiere:

* Node.js 22.
* npm.
* Git.
* Conexión a Internet.
* Un sandbox válido de TestYard.

---

### 7. Instalación y configuración

Clonar el repositorio:

```bash
git clone https://github.com/manfrednunez/qa-final-project.git
```

Ingresar al directorio del proyecto:

```bash
cd qa-final-project
```

Instalar las dependencias:

```bash
npm ci
```

Instalar el navegador Chromium para Playwright:

```bash
npx playwright install chromium
```

#### Variables de entorno

| Variable              | Descripción                              |
| :-------------------- | :--------------------------------------- |
| `TESTYARD_SANDBOX_ID` | Identificador del sandbox de TestYard.   |
| `BASE_URL_TESTYARD`   | URL base de TestYard.                    |
| `BASE_URL_UI`         | URL base configurada para Playwright UI. |

Las pruebas utilizan aplicaciones de demostración y datos de prueba. Se debe utilizar un sandbox autorizado para las operaciones que modifican información en TestYard.

---

### 8. Ejecución de pruebas

#### Postman mediante Newman

```bash
npm run test:newman
```

#### Playwright API

```bash
npm run test:api
```

#### Playwright UI

```bash
npm run test:ui
```

#### Todas las pruebas Playwright

```bash
npx playwright test
```

#### Visualización del reporte HTML

```bash
npx playwright show-report
```

---

### 9. Integración continua

El proyecto cuenta con un pipeline de integración continua implementado mediante GitHub Actions.

El workflow se encuentra en:

`.github/workflows/ci.yml`

La ejecución se activa automáticamente mediante eventos `push` y `pull_request` dirigidos a la rama `main`.

El pipeline realiza las siguientes actividades:

* Descarga del repositorio.
* Configuración de Node.js.
* Instalación de dependencias.
* Instalación de Chromium y sus dependencias.
* Ejecución de las pruebas Postman mediante Newman.
* Ejecución de las pruebas Playwright API y UI.
* Publicación de reportes y evidencias como artefactos.

Los reportes se publican incluso cuando existen pruebas fallidas, permitiendo analizar los resultados y realizar el diagnóstico correspondiente.

---

### 10. Resultados de ejecución

#### GitHub Actions

| Módulo                    | Ejecutadas | Exitosas | Fallidas |
| :------------------------ | :--------: | :------: | :------: |
| Postman / Newman          |     15     |    15    |    0     |
| Playwright API – TestYard |     5      |    5     |    0     |
| Playwright API – Toolshop |     5      |    5     |    0     |
| Playwright UI – TestYard  |     5      |    5     |    0     |
| Playwright UI – Toolshop  |     5      |    0     |    5     |
| **Total**                 |   **35**   |  **30**  |  **5**   |

Porcentaje de éxito en CI: **85,71 %**.

La ejecución mediante Newman registró 15 solicitudes, 15 scripts de prueba y 23 aserciones, sin fallos.

#### Ejecución local

Las pruebas pueden ejecutarse localmente utilizando los comandos descritos en este documento. Los resultados y reportes de la ejecución local se adjuntan como evidencias del proyecto.

---

### 11. Limitaciones conocidas

Durante la ejecución de las pruebas UI de Toolshop mediante GitHub Actions, se identificó una restricción externa relacionada con el mecanismo de seguridad de Cloudflare.

La aplicación presenta una pantalla de verificación de seguridad que impide que Playwright acceda a los elementos necesarios para ejecutar los escenarios automatizados.

Esta situación afecta los cinco casos UI de Toolshop en el entorno de integración continua. Las pruebas API de ambas aplicaciones, las pruebas Newman y las pruebas UI de TestYard se ejecutan correctamente en CI.

Como parte del proceso de diagnóstico, se realizaron pruebas utilizando runners Ubuntu y Windows, así como un intento experimental de implementación de un entorno Docker, sin conseguir una solución operativa para la entrega.

Se decidió conservar la configuración original del pipeline y mantener las pruebas activas, sin omitir escenarios ni alterar artificialmente sus resultados.

Las capturas de pantalla, trazas y reportes permiten documentar esta limitación externa.

---

### 12. Gestión de datos de prueba

Para las operaciones de creación de órdenes en TestYard, se implementó una selección dinámica de productos con inventario disponible.

Esta mejora evita utilizar productos agotados y reduce los conflictos HTTP 409 asociados a la falta de existencias.

La disponibilidad de inventario continúa siendo una precondición para la ejecución exitosa de este escenario.

---

### 13. Reportes y evidencias

El proyecto genera los siguientes reportes:

* Reporte JUnit XML de Newman.
* Reporte HTML de Playwright.
* Capturas de pantalla de pruebas fallidas.
* Trazas de ejecución de Playwright.
* Artefactos de ejecución de GitHub Actions.
* Evidencias de ejecución local.

Los artefactos de integración continua pueden consultarse desde la sección Actions del repositorio, dentro de cada ejecución del workflow:

https://github.com/manfrednunez/qa-final-project/actions

---

### 14. Documentación complementaria

* `TEST_PLAN.md`: planificación, alcance y estrategia de pruebas.
* `TEST_CASES.md`: documentación y matriz de casos de prueba.
* `README.md`: descripción, configuración, ejecución y resultados del proyecto.

---

### 15. Conclusiones

El proyecto integra 35 casos de prueba automatizados utilizando herramientas de automatización API y UI, aplicando el patrón Page Object Model y un proceso de integración continua mediante GitHub Actions.

Los resultados obtenidos permiten validar diferentes funcionalidades de las aplicaciones seleccionadas, identificar limitaciones del entorno de ejecución y generar evidencias para el análisis de resultados.

La implementación proporciona una base organizada y mantenible para futuras ampliaciones de la cobertura de pruebas y mejoras del proceso de automatización.