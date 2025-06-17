# Trabajo Práctico: Metodología de Pruebas de Software 


## Objetivo General

El presente trabajo práctico busca que los alumnos elaboren un plan de pruebas sistemático, enmarcado en los fundamentos teórico-prácticos de las metodologías de prueba de software, con énfasis en la importancia de las pruebas unitarias y de integración dentro del ciclo de vida de desarrollo de software (SDLC). 

A través de esta actividad, se espera que los participantes:

- Aplicar técnicas de verificación y validación para garantizar la fiabilidad y mantenibilidad del software.
- Comprendan el rol crítico de las pruebas en la detección temprana de defectos, la validación de interacciones entre componentes y la reducción de riesgos en etapas posteriores del SDLC (como el mantenimiento o la integración continua).
- Refuercen buenas prácticas de desarrollo, vinculando la implementación de casos de prueba con estándares de calidad y requisitos funcionales.
- Este objetivo se alinea con los principios académicos de la materia, donde la calidad del software no solo se mide por su funcionalidad, sino también por su capacidad para evolucionar y adaptarse a cambios, sustentada en un proceso de testing riguroso y documentado.
 

## Aspectos formales del Trabajo Práctico

### Formación de grupos

Los grupos deben estar conformados por 2-5 integrantes. 

Cada integrante debe confeccionar como mínimo 3 casos de prueba unitaria y 2 casos de prueba de integración y no pueden ser igual al de otro integrante o repetirse.

### Selección de herramientas y lenguaje 

Elegir un lenguaje de programación (ej: Python, Java, JavaScript, C#, etc.). 

Seleccionar una herramienta de testing asociada al lenguaje (ej: JUnit para Java, pytest para Python, Jest para JavaScript).

### Selección del software a probar:  

**Opción 1:** 
Usar código fuente existente (Ej: un proyecto open-source, un sistema en desarrollo con autorización previa). 

**Opción 2:** 
Desarrollar un pequeño proyecto (Ej: un sistema de gestión de tareas, un Marketplace, un punto de ventas) como base para las pruebas.

### Desarrollo de casos de prueba

**Pruebas unitarias:** 
Enfocarse en funciones/módulos individuales. Validar casos límite, entradas inválidas y comportamientos esperados.

**Pruebas de integración:** 
Verificar la interacción entre componentes (ej: conexión a bases de datos, APIs, módulos interdependientes, mensajes entre objetos, integración de componentes o módulos).

### Ejecución y documentación

Ejecutar los casos de prueba y registrar resultados.
Documentar errores-defectos-fallos encontrados y cómo fueron resueltos.
 
### Entrega final

Presentar un informe estructurado que incluya:
- Plan de pruebas. 
- Casos de prueba diseñados (con descripción, pasos y resultados esperados según como se defino el estándar en clase, o proponer un modelo diferente).
- Evidencia de ejecución (Ej: capturas, logs, reportes).
- Conclusiones sobre las técnicas empleadas y la funcionalidad de las herramientas.
 
### Fecha de entrega y Exposición 

2da semana de junio, se expone en clase.


## Herramientas y Lenguajes Recomendados

### Lenguajes de Programación

- Java: JUnit, Mockito, TestNG.
- Python: pytest, unittest, coverage.py.
- JavaScript/Node.js: Jest, Mocha, Chai.
- C#: NUnit, xUnit, MSTest.
- PHP: PHPUnit.
 
### Herramientas de Pruebas de Integración

- APIs: Postman, REST Assured (Java), Supertest (JavaScript).
- Interfaz gráfica: Selenium, Cypress, Puppeteer.
- Bases de datos: Herramientas de mocking (ej: SQLite en memoria) o frameworks como Testcontainers.
 
### Herramientas Auxiliares (Caja Blanca)

- Cobertura de código: JaCoCo (Java), coverage.py (Python), Istanbul (JavaScript).
