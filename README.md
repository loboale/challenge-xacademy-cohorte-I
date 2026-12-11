# 🏨 Shady Meadows - QA Automation Challenge

[![CI - Cypress QA Tests](https://github.com/loboale/challenge-xacademy-cohorte-I/actions/workflows/test_qa.yaml/badge.svg)](https://github.com/loboale/challenge-xacademy-cohorte-I/actions/workflows/test_qa.yaml)

## 📊 Reporte de Pruebas en Vivo
Puedes ver el reporte de los últimos resultados de las pruebas aquí: [Ver Reporte de Cypress](https://loboale.github.io/challenge-xacademy-cohorte-I/)

Proyecto de automatización de pruebas para el challenge final de **QA Automation - XAcademy 2026 (Cohorte I)**.

**Autor:** Alexis Aragón Rodriguez  
**Repositorio:** [GitHub](https://github.com/loboale/challenge-xacademy-cohorte-I)

## 📋 Descripción del Proyecto

Automatización de pruebas funcionales, de validación y de API para el sistema de reservas de hotel **Shady Meadows** (`https://automationintesting.online/`). El proyecto cubre tres módulos principales (Reservas, Contacto y Administración) utilizando **Cypress** con **Page Object Model**, **custom commands** y **fixtures**.

El objetivo es demostrar habilidades de testing automation real, incluyendo detección y documentación de bugs, validación de respuestas de API, y organización profesional de casos de prueba.

## 🧪 Estrategia de Pruebas (Testing Strategy)

Este proyecto implementa una arquitectura de pruebas híbrida para garantizar velocidad, estabilidad y cobertura real:

- **`reservas-mock.cy.js` (UI con Mocks):** Se ejecuta en cada Push (CI/CD). Utiliza `cy.intercept` para simular las respuestas de la API (`201`, `400`, `409`). Esto garantiza que la suite sea ultrarrápida, determinística y no dependa de la disponibilidad de la página pública externa.
- **`reservas-real.cy.js` (Integración Real):** Pruebas E2E reales que validan la comunicación con la API pública. Al depender de un servidor externo compartido, se recomiendan para ejecuciones programadas o validaciones manuales previas a un release.

## 🗂️ Estructura del Proyecto

```text
challenge-xacademy-cohorte-I/
├── cypress/
│   ├── e2e/                    # Especificaciones de prueba (specs)
│   │   ├── reservas-mock.cy.js # Reservas (Mocked - CI)
│   │   ├── reservas-real.cy.js # Reservas (Integración Real)
│   │   ├── contacto.cy.js      # Módulo de Contacto
│   │   └── admin.cy.js         # Módulo de Administración
│   ├── fixtures/               # Datos de prueba en JSON
│   ├── pages/                  # Page Object Models
│   ├── commands/               # Custom Commands de Cypress
│   └── support/                # Configuración y manejo de errores
├── .github/workflows/          # Pipelines de CI/CD y GitHub Pages
├── .gitignore
├── README.md
└── package.json
```

## 🧪 Módulos y Tests Automatizados

### 📅 Módulo de Reservas (`Mocks para CI: reservas-mock.cy.js`)
| ID | Descripción | Tipo |
|----|-------------|------|
| TC-Res-01 | Reserva exitosa con datos válidos | Happy Path |
| TC-Res-02 | Formulario vacío muestra errores de validación | Validación |
| TC-Res-03 | Límites de caracteres (Nombre min 3, Apellido max 30) | Borde |
| TC-Res-04 | Teléfono con 10 dígitos (error 400) | Validación |
| TC-Res-05 | Fechas en el pasado (bug - API responde 201) | Bug Documentado |
| TC-Res-06 | Correo con formato incompleto (bug - API responde 201) | Bug Documentado |
| TC-Res-07 | Fechas invertidas provocan error 409 y pantalla negra | Bug Documentado |
| TC-Res-08 | Teléfono con caracteres alfabéticos (bug - API responde 201) | Bug Documentado |
| TC-Res-09 | Reserva duplicada (bug - API responde 409) | Bug Documentado |

### 📅 Módulo de Reservas (`Integración: reservas-real.cy.js`)
| ID | Descripción | Tipo |
|----|-------------|------|
| TC-Res-01 | Reserva exitosa con datos válidos | Happy Path |
| TC-Res-02 | Formulario vacío muestra errores de validación | Validación |

### 📧 Módulo de Contacto (`contacto.cy.js`)
| ID | Descripción | Tipo |
|----|-------------|------|
| TC-Cont-01 | Envío exitoso del formulario de contacto | Happy Path |
| TC-Cont-02 | Formulario vacío muestra errores de validación | Validación |
| TC-Cont-03 | Teléfono con caracteres alfabéticos (bug - API responde 200) | Bug Documentado |
| TC-Cont-04 | Name con caracteres numéricos (bug - API responde 200) | Bug Documentado |
| TC-Cont-05 | Email con formato inválido (bug - API responde 200) | Bug Documentado |
| TC-Cont-06 | Message supera los 2000 caracteres (API rechaza con 400) | Borde |

### 🔐 Módulo de Administración (`admin.cy.js`)
| ID | Descripción | Tipo |
|----|-------------|------|
| TC-Adm-01 | Login exitoso como administrador | Happy Path |
| TC-Adm-02 | Login fallido con credenciales inválidas | Validación |
| TC-Adm-03 | Login con campos vacíos - muestra "Invalid credentials" | Validación |
| TC-Adm-04 | Acceso no autorizado - redirige al login | Validación |
| TC-Adm-05 | Creación de habitación duplicada (bug - API responde 201) | Bug Documentado |
| TC-Adm-06 | Responder mensaje - falta botón "Reply" | Bug Documentado |
| TC-Adm-07 | Creación de nueva habitación con datos válidos | Happy Path |
| TC-Adm-08 | Falta el precio - muestra "Failed to create room" | Validación |
| TC-Adm-09 | Sección Report es visible | Smoke Test |
| TC-Adm-10 | Branding - error "Url should be a correct url format" | Bug Documentado |

## 🐛 Bugs Documentados

Todos los bugs encontrados durante las pruebas exploratorias y automatizadas están documentados en **Trello**, siguiendo un formato profesional con evidencia, pasos para reproducir y severidad.

🔗 **Tablero de Trello:** [Challenge Final - QA Automation - Xacademy](https://trello.com/b/FIDYVuCB)

**Bugs críticos encontrados:**
- `BUG-SHADY-001`: Fechas invertidas provocan error 409 y pantalla negra.
- `BUG-SHADY-002`: Reserva duplicada provoca error 409 y pantalla negra.
- `BUG-SHADY-004`: El sistema permite reservar con fechas en el pasado.

## 🚀 Cómo Ejecutar

1. Clonar el repositorio:
   ```bash
   git clone https://github.com/loboale/challenge-xacademy-cohorte-I.git
   ```
2. Instalar dependencias:
   ```bash
   npm install
   ```
3. Ejecutar Cypress:
   ```bash
   npx cypress open
   ```

   
