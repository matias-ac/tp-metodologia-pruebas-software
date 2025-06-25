# Casos de prueba unitarios

Este documento incluye casos de prueba unitarios.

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

## Test Case Unit 01

- **ID**: TCU-01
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

## Test Case Unit 02

- **ID**: TCU-02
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

## Test Case Unit 03

- **ID**: TCU-03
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

## Test Case Unit 04

- **ID**: TCU-04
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

## Test Case Unit 05

- **ID**: TCU-05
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

## Test Case Unit 06

- **ID**: TCU-06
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

## Test Case Unit 07

- **ID**: TCU-07
- **Módulo**: `src/utils/storage.ts`
- **Método/función bajo prueba**: `loadTransactions`
- **Tipo de prueba**: unitaria
- **Descripción**: verificar que retorna un array vacío cuando al método getItem de localStorage retorna null
- **Precondiciones**: mockear el objeto global localStorage y su método getItem para que retorne null
- **Datos de entrada**: la función no recibe datos de entrada en este test
- **Pasos a ejecutar**:
  - mockear la variable global `localStorage` y su método `getItem` para que retorne `null`
  - llamar a `loadTransactions`
- **Resultado esperado**: `loadTransactions` retorna un array vacío

---

## Test Case Unit 08

- **ID**: TCU-08
- **Módulo**: `src/utils/storage.ts`
- **Método/función bajo prueba**: `loadTransactions`
- **Tipo de prueba**: unitaria
- **Descripción**: verificar que retorna un array con 2 transacciones cuando al método getItem de localStorage retorna un array con 2 transacciones
- **Precondiciones**: mockear el objeto global localStorage y su método getItem para que retorne un array con 2 transacciones
- **Datos de entrada**: la función no recibe datos de entrada en este test
- **Pasos a ejecutar**:
  - mockear la variable global `localStorage` y su método `getItem` para que retorne un array con 2 transacciones
  - llamar a `loadTransactions`
- **Resultado esperado**: `loadTransactions` retorna un array con 2 transacciones

---
