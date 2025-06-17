# Trabajo Práctico: Metodologías de Pruebas de Software

> Consigna del TP: `/docs/consigna-tp.md`  

> Casos de prueba: `/docs/casos-de-prueba.md`  


## Gestor de Gastos e Ingresos

### Descripción del proyecto elegido

Aplicación web para gestionar gastos e ingresos y conocer un balance total y mensual en base a las transacciones ingresadas.


### Dependencias principales

- **Frontend**: React + Vite
- **Estilos**: Tailwind CSS 
- **Íconos**: Lucide React 
- **Testing:** Vitest + React Testing Library
- **Linting:** ESLint


### Requisitos

- Node.js >= v18.0
- npm >= v9.0
- Git


### Instalación y configuración 

#### 1. Clonar repositorio con ssh

```bash
git clone git@gitlab.com:ifts-18/tp-metodologia-pruebas.git
cd tp-metodologia-pruebas
```

#### 2. Instalar dependencias 


```bash
npm install
```


### Comandos disponibles

- `npm run dev`: Inicia servidor de desarrollo (Vite)
- `npm run build`: Genera build de producción 
- `npm run preview`: Previsualiza build de producción 
- `npm run lint`: Ejecuta linter (ESLint)
- `npm run test-unit`: Ejecuta las pruebas unitarias
- `npm run test-unit-dev`: Ejecuta las pruebas unitarias en modo watch
- `npm run test-integration`: Ejecuta las pruebas de integración
- `npm run test-integration-dev`: Ejecuta las pruebas de integración en moto watch
- `npm run test-all`: Ejecuta las pruebas unitarias + integración
