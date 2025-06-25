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
- **Método/función bajo prueba**: `calculateTotalIncome`
- **Tipo de prueba**: integración
- **Descripción**: verificar la integración de agregar una transacción desde el componente TransactionForm hacia el componente TransactionList
- **Precondiciones**: -
- **Datos de entrada**: array de tipo Transaction vacío
- **Pasos a ejecutar**:
  - llamar a la función calculateTotalIncome pasándole el array de tipo Transaction vacío
- **Resultado esperado**: el resultado debe ser 0

---
