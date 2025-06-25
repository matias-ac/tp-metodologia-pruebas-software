# Casos de prueba de integración

Este documento incluye casos de prueba de integración.

---

## ejemplo: test case NN

- **ID**:
- **Módulo**: `<path/del/modulo>`
- **Método/función bajo prueba**: `<nombre-funcion-bajo-prueba>`
- **Tipo de prueba**:
- **Descripción**:
- **Precondiciones**:
- **Datos de entrada**:
- **Pasos a ejecutar**:
- **Resultado esperado**:

---

## Test Case Integration 01

- **ID**: TCI-01
- **Módulo**: `src/components/TransactionForm.tsx`
- **Método/función bajo prueba**: `TransactionForm`
- **Tipo de prueba**: integración
- **Descripción**: verificar la integración de agregar una transacción desde el componente TransactionForm hacia el componente TransactionList
- **Precondiciones**: -
- **Datos de entrada**:
  - tipo de transacción: gasto
  - monto: 1000
  - categoría: Transporte
  - descripción: nuevo gasto
- **Pasos a ejecutar**:
  - click en el botón "Transacciones"
  - click en el botón "Nueva Transacción"
  - click en "Gasto"
  - ingresar 1000 en "Monto"
  - seleccionar categoría "Transporte"
  - tipear la descripción "nuevo gasto"
  - click en el botón "Agregar Transacción"
- **Resultado esperado**: la transacción se agrega al componente TransactionList

---

## Test Case Integration 02

- **ID**: TCI-01
- **Módulo**: `src/components/TransactionForm.tsx`
- **Método/función bajo prueba**: `TransactionForm`
- **Tipo de prueba**: integración
- **Descripción**: verificar que TransactionForm puede almacenar una transacción en el localStorage de un navegador web
- **Precondiciones**: correr la app en el localhost ('npm run dev')
- **Datos de entrada**:
  - tipo de transacción: gasto
  - monto: 1000
  - categoría: Transporte
  - descripción: test
- **Pasos a ejecutar**:
  - click en el botón "Transacciones"
  - click en el botón "Nueva Transacción"
  - click en "Gasto"
  - ingresar 1000 en "Monto"
  - seleccionar categoría "Transporte"
  - tipear la descripción "nuevo gasto"
  - click en el botón "Agregar Transacción"
- **Resultado esperado**: la transacción se almacena en el localStorage

---
