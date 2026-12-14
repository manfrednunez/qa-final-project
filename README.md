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
* Firefox.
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
* Creación, consulta, actualización y eliminación de usuarios.
* Creación y consulta de órdenes.
* Validación de estructuras JSON.
* Validación de códigos de estado HTTP.
* Consulta de categorías y marcas.
* Validación de autenticación y autorización.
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
* Firefox para Playwright, instalado mediante los comandos de configuración del proyecto.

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

Instalar el navegador Firefox para Playwright:

```bash
npx playwright install firefox
```

Firefox se establece como navegador predeterminado para las pruebas UI mediante el archivo `playwright.config.js`.

#### Variables de entorno

| Variable              | Descripción                                                                     |
| :-------------------- | :------------------------------------------------------------------------------ |
| `TESTYARD_SANDBOX_ID` | Identificador del sandbox de TestYard.                                          |
| `BASE_URL_TESTYARD`   | URL base de TestYard, cuando corresponda según la configuración de las pruebas. |
| `BASE_URL_UI`         | URL base configurada en Playwright.                                             |

Para las ejecuciones locales de Newman, se debe revisar la configuración del ambiente de Postman ubicado en `postman/environments/` y verificar que el identificador del sandbox sea válido.

En GitHub Actions, las variables utilizadas por el workflow se configuran desde la sección Settings del repositorio, en Secrets and variables → Actions.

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

El workflow se encuentra en `.github/workflows/ci.yml`.

La configuración final del workflow contempla la ejecución automática mediante eventos `push` y `pull_request` dirigidos a la rama `main`.

El pipeline realiza las siguientes actividades:

* Descarga del repositorio.
* Configuración de Node.js 22.
* Instalación de dependencias mediante npm.
* Instalación de Firefox y sus dependencias.
* Creación del directorio de reportes.
* Ejecución de las pruebas Postman mediante Newman.
* Ejecución de las pruebas Playwright API y UI.
* Publicación de reportes y evidencias como artefactos.

El entorno de ejecución utiliza un runner Ubuntu proporcionado por GitHub Actions.

Las pruebas UI se ejecutan utilizando Firefox en modo headless, permitiendo su ejecución automatizada sin necesidad de una interfaz gráfica visible.

Los reportes disponibles se publican incluso cuando existen pruebas fallidas, permitiendo analizar los resultados y realizar el diagnóstico correspondiente.

---

### 10. Resultados de ejecución

#### GitHub Actions

Los resultados obtenidos durante la validación de la configuración con Firefox fueron los siguientes:

| Módulo                    | Ejecutadas | Exitosas | Fallidas |
| :------------------------ | :--------: | :------: | :------: |
| Newman – TestYard         |     8      |    8     |    0     |
| Newman – Toolshop         |     7      |    7     |    0     |
| Playwright API – TestYard |     5      |    5     |    0     |
| Playwright API – Toolshop |     5      |    5     |    0     |
| Playwright UI – TestYard  |     5      |    5     |    0     |
| Playwright UI – Toolshop  |     5      |    5     |    0     |
| **Total**                 |   **35**   |  **35**  |  **0**   |

**Porcentaje de éxito en CI: 100 %.**

#### Resultados de Newman

| Indicador                    |  Resultado   |
| :--------------------------- | :----------: |
| Solicitudes ejecutadas       |      15      |
| Scripts de prueba ejecutados |      15      |
| Aserciones ejecutadas        |      23      |
| Aserciones fallidas          |      0       |
| Duración de ejecución        | 4,5 segundos |
| Tiempo promedio de respuesta |    286 ms    |

#### Resultados de Playwright

| Indicador              |   Resultado   |
| :--------------------- | :-----------: |
| Pruebas API ejecutadas |      10       |
| Pruebas UI ejecutadas  |      10       |
| Pruebas exitosas       |      20       |
| Pruebas fallidas       |       0       |
| Duración de ejecución  | 16,6 segundos |

Los resultados de rendimiento corresponden a la primera ejecución exitosa con Firefox en GitHub Actions.

La estabilidad de la configuración fue evaluada mediante una segunda ejecución del pipeline en la rama experimental `experiment/firefox`, obteniendo nuevamente resultados exitosos.

#### Comparación de resultados en CI

| Módulo                        |  Chromium   |  Firefox  |
| :---------------------------- | :---------: | :-------: |
| Postman / Newman              |    15/15    |   15/15   |
| Playwright API                |    10/10    |   10/10   |
| Playwright UI – TestYard      |     5/5     |    5/5    |
| Playwright UI – Toolshop      |     0/5     |    5/5    |
| **Total de pruebas exitosas** |  **30/35**  | **35/35** |
| **Porcentaje de éxito**       | **85,71 %** | **100 %** |

#### Ejecución local

Las pruebas pueden ejecutarse localmente utilizando los comandos descritos en este documento.

Los resultados y reportes de las ejecuciones locales se adjuntan como evidencias del proyecto, permitiendo complementar los resultados obtenidos mediante GitHub Actions.

---

### 11. Diagnóstico de incidencias y limitaciones conocidas

Durante las primeras ejecuciones de las pruebas UI de Toolshop mediante GitHub Actions, se identificó una restricción externa relacionada con el mecanismo de seguridad de Cloudflare.

La aplicación presentaba una pantalla de verificación de seguridad que impedía que Playwright accediera a los elementos necesarios para ejecutar los escenarios automatizados.

Esta situación afectaba los cinco casos UI de Toolshop cuando se utilizaba Chromium en el entorno de integración continua. Las pruebas API de ambas aplicaciones, las pruebas Newman y las pruebas UI de TestYard se ejecutaban correctamente.

#### Proceso de diagnóstico

| Alternativa evaluada            | Resultado                                        |
| :------------------------------ | :----------------------------------------------- |
| Runner Ubuntu con Chromium      | Fallos en las cinco pruebas UI de Toolshop.      |
| Runner Windows con Chromium     | Persistencia de los problemas de ejecución.      |
| Entorno experimental con Docker | No se obtuvo una solución operativa.             |
| Runner Ubuntu con Firefox       | Ejecución exitosa de los 35 casos automatizados. |
| Segunda ejecución con Firefox   | Confirmación de los resultados exitosos.         |

La evaluación de Firefox se realizó inicialmente en una rama experimental denominada `experiment/firefox`, con el propósito de mantener aislados los cambios de configuración y proteger la estabilidad de la rama principal.

Los resultados obtenidos permitieron seleccionar Firefox como navegador para la configuración final del proyecto.

No fue necesario modificar las aserciones, deshabilitar escenarios, omitir casos de prueba ni alterar artificialmente sus resultados.

Aunque las ejecuciones con Firefox fueron exitosas, estos resultados no permiten atribuir exclusivamente a Chromium la causa de los bloqueos anteriores.

#### Mecanismo de detección de Cloudflare

El proyecto conserva el archivo `tests/utils/cloudflareGuard.js`, cuya finalidad es identificar posibles desafíos de seguridad durante la ejecución de las pruebas UI de Toolshop.

Este mecanismo permite reportar explícitamente una incidencia externa cuando se detecta una pantalla de verificación de Cloudflare.

Las capturas de pantalla, trazas y reportes de las ejecuciones anteriores se conservan como evidencia histórica del proceso de diagnóstico.

#### Riesgos y limitaciones

Debido a que las aplicaciones bajo prueba son servicios externos, la ejecución automatizada continúa dependiendo de factores como:

* Disponibilidad de las aplicaciones.
* Conectividad a Internet.
* Cambios en las interfaces gráficas.
* Cambios en los endpoints de las APIs.
* Disponibilidad de datos de prueba.
* Políticas y mecanismos de seguridad externos.
* Disponibilidad de inventario en TestYard.

Las ejecuciones exitosas demuestran el funcionamiento del framework bajo las condiciones evaluadas, pero no garantizan que futuras ejecuciones estén libres de incidencias externas.

---

### 12. Gestión de datos de prueba

Para las operaciones de creación de órdenes mediante Playwright API en TestYard, se implementó una selección dinámica de productos con inventario disponible.

Esta mejora evita utilizar productos agotados y reduce los conflictos HTTP 409 asociados a la falta de existencias.

La disponibilidad de inventario continúa siendo una precondición para la ejecución exitosa de este escenario.

La gestión de datos de prueba permite reducir la dependencia de identificadores fijos y mejorar la estabilidad de las pruebas automatizadas.

---

### 13. Reportes y evidencias

El proyecto genera los siguientes reportes:

* Reporte JUnit XML de Newman.
* Reporte HTML de Playwright.
* Capturas de pantalla de pruebas fallidas.
* Trazas de ejecución de Playwright en caso de fallo.
* Artefactos de ejecución de GitHub Actions.
* Evidencias de ejecución local.

La carpeta `evidencias/` contiene los resultados y recursos utilizados para documentar la ejecución de las pruebas y el proceso de diagnóstico.

Las evidencias históricas permiten demostrar las incidencias identificadas durante el desarrollo, mientras que los reportes de las ejecuciones exitosas permiten verificar los resultados finales de la automatización.

Los artefactos de integración continua pueden consultarse desde la sección Actions del repositorio, dentro de cada ejecución del workflow:

https://github.com/manfrednunez/qa-final-project/actions

Los artefactos generados por el workflow cuentan con un período de retención de siete días.

---

### 14. Documentación complementaria

* `TEST_PLAN.md`: planificación, alcance y estrategia de pruebas.
* `TEST_CASES.md`: documentación y matriz de casos de prueba.
* `README.md`: descripción, configuración, ejecución y resultados del proyecto.

---

### 15. Conclusiones

El proyecto integra 35 casos de prueba automatizados utilizando herramientas de automatización API y UI, aplicando el patrón Page Object Model y un proceso de integración continua mediante GitHub Actions.

Durante el desarrollo se implementaron escenarios positivos y negativos, validaciones de servicios REST, interacciones con interfaces gráficas y mecanismos de generación de reportes y evidencias.

El proceso de integración continua permitió identificar incidencias relacionadas con factores externos y realizar diferentes evaluaciones técnicas para mejorar la estabilidad de las ejecuciones automatizadas.

La evaluación de compatibilidad con Firefox permitió obtener un resultado de 35 pruebas exitosas de 35 ejecutadas, alcanzando un porcentaje de éxito del 100 % en GitHub Actions. Este resultado fue confirmado mediante una segunda ejecución exitosa.

Asimismo, la implementación de una selección dinámica de productos con inventario disponible contribuyó a mejorar la estabilidad de las pruebas de creación de órdenes en TestYard.

Los resultados obtenidos demuestran el cumplimiento del alcance de automatización establecido para el proyecto y la integración de las herramientas Postman, Newman, Playwright y GitHub Actions.

La solución desarrollada proporciona una base organizada, reutilizable y mantenible para futuras ampliaciones de la cobertura de pruebas y mejoras del proceso de automatización de software.