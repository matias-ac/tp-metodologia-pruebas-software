# Casos de prueba

Este documento incluye casos de prueba unitarios y de integración.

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

## Test Case 01

- **ID**: TC-01
- **Módulo**: `src/utils/calculations.ts`
- **Método/función bajo prueba**: `calculateTotalIncome`
- **Tipo de prueba**: unitaria
- **Descripción**: verificar que retorna 0 cuando recibe una lista de transacciones vacía
- **Precondiciones**: declarar un array de transacciones vacío
- **Datos de entrada**: array de tipo Transaction vacío
- **Pasos a ejecutar**:
  - llamar a la función calculateTotalIncome pasándole el array de tipo Transaction vacío
- **Resultado esperado**: el resultado debe ser 0

---

## Test Case 02

- **ID**: TC-02
- **Módulo**: `src/utils/calculations.ts`
- **Método/función bajo prueba**: `calculateTotalIncome`
- **Tipo de prueba**: unitaria
- **Descripción**: verificar que retorna 0 cuando recibe una lista de transacciones que no contiene ingresos y sólo tiene 2 gastos
- **Precondiciones**: declarar un array de tipo Transaction que contenga 2 elementos de tipo "expense"
- **Datos de entrada**: array de tipo Transaction con 2 elementos de tipo "expense"
- **Pasos a ejecutar**:
  - llamar a la función calculateTotalIncome pasándole el array de tipo Transaction con 2 elementos de tipo "expense"
- **Resultado esperado**: el resultado debe ser 0

---

## Test Case 03

- **ID**: TC-03
- **Módulo**: `src/utils/calculations.ts`
- **Método/función bajo prueba**: `calculateTotalBalance`
- **Tipo de prueba**: unitaria
- **Descripción**: verificar que retorna 100 cuando recibe una lista de transacciones que sólo tiene 2 ingresos de 50 cada uno
- **Precondiciones**: declarar un array de tipo Transaction que contenga 2 elementos de tipo "income" y monto 50 cada uno
- **Datos de entrada**: array de tipo Transaction con 2 elementos de tipo "income" de 50 cada uno
- **Pasos a ejecutar**:
  - llamar a la función calculateTotalBalance pasándole el array de tipo Transaction con 2 elementos de tipo "income" de 50 cada uno
- **Resultado esperado**: el resultado debe ser 100

---

## Test Case 04

- **ID**: TC-03
- **Módulo**: `src/utils/calculations.ts`
- **Método/función bajo prueba**: `calculateTotalBalance`
- **Tipo de prueba**: unitaria
- **Descripción**: verificar que retorna 83 cuando recibe una lista de transacciones que sólo tiene 2 ingresos de 50 cada uno y 1 gasto de 17
- **Precondiciones**: declarar un array de tipo Transaction que contenga 3 elementos: 2 de tipo "income" de 50 cada uno y 1 de tipo "expense" de 17
- **Datos de entrada**: array de tipo Transaction con 2 elementos de tipo "income" y 1 elemento de tipo "expense"
- **Pasos a ejecutar**:
  - llamar a la función calculateTotalIncome pasándole el array de tipo Transaction con 2 elementos de tipo "income" de 50 cada uno y 1 elemento de tipo "expense" de 17
- **Resultado esperado**: el resultado debe ser 83

---

## Test Case 05

- **ID**: TC-05
- **Módulo**: `src/utils/storage.ts`
- **Método/función bajo prueba**: `saveTransactions`
- **Tipo de prueba**: unitaria
- **Descripción**: verificar que llama al método setItem de localStorage con los parámetros correctos
- **Precondiciones**: mockear el objeto global localStorage y su método setItem
- **Datos de entrada**: un array vacío de tipo Transaction[]
- **Pasos a ejecutar**:
  - mockear la variable global `localStorage` y su método `setItem`
  - llamar a `saveTransactions` con un array vacío de tipo Transaction[]
- **Resultado esperado**: la función localStorage.setItem(//Parametros...) se llamó con storage key y el array en formato string

---

## Test Case 06

- **ID**: TC-06
- **Módulo**: `src/utils/storage.ts`
- **Método/función bajo prueba**: `loadTransactions`
- **Tipo de prueba**: unitaria
- **Descripción**: verificar que llama al método getItem de localStorage con la storage key
- **Precondiciones**: mockear el objeto global localStorage y su método getItem
- **Datos de entrada**: la función no recibe datos de entrada en este test
- **Pasos a ejecutar**:
  - mockear la variable global `localStorage` y su método `getItem`
  - llamar a `loadTransactions`
- **Resultado esperado**: la función getItem se llamó una vez con la storage key

---
