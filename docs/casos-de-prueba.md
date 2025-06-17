# Casos de prueba

Este documento incluye casos de prueba unitarios y de integración.

---
## ejemplo: test case NN 

- **ID**:
- **Módulo**: 
- **Método/función bajo prueba**:
- **Tipo de prueba**: 
- **Descripción**: 
- **Precondiciones**: 
- **Datos de entrada**:
- **Pasos a ejecutar**:
- **Resultado esperado**: 

---
# Test Case 01

- **ID**: TC-01
- **Módulo**: `src/utils/calculations.ts`
- **Método/función bajo prueba**: `calculateTotalIncome`
- **Tipo de prueba**: unitaria
- **Descripción**: verificar que retorna 0 cuando recibe una lista de transacciones vacía
- **Precondiciones**: tener un array de transacciones vacío
- **Datos de entrada**: array de tipo Transaction vacío
- **Pasos a ejecutar**: llamar a la función calculateTotalIncome pasándole el array de tipo Transaction vacío
- **Resultado esperado**: el resultado debe ser 0

---
# Test Case 02

- **ID**: TC-02
- **Módulo**: `src/utils/calculations.ts`
- **Método/función bajo prueba**: `calculateTotalIncome`
- **Tipo de prueba**: unitaria
- **Descripción**: verificar que retorna 0 cuando recibe una lista de transacciones que sólo tiene 2 gastos
- **Precondiciones**: tener un array de tipo Transaction que contenga 2 elementos de tipo "expense"
- **Datos de entrada**: array de tipo Transaction con 2 elementos de tipo "expense"
- **Pasos a ejecutar**: llamar a la función calculateTotalIncome pasándole el array de tipo Transaction con 2 elementos de tipo "expense"
- **Resultado esperado**: el resultado debe ser 0

---
# Test Case 03

- **ID**: TC-03
- **Módulo**: `src/utils/calculations.ts`
- **Método/función bajo prueba**: `calculateTotalBalance`
- **Tipo de prueba**: unitaria
- **Descripción**: verificar que retorna 100 cuando recibe una lista de transacciones que sólo tiene 2 gastos
- **Precondiciones**: tener un array de tipo Transaction que contenga 2 elementos de tipo "expense"
- **Datos de entrada**: array de tipo Transaction con 2 elementos de tipo "expense"
- **Pasos a ejecutar**: llamar a la función calculateTotalIncome pasándole el array de tipo Transaction con 2 elementos de tipo "expense"
- **Resultado esperado**: el resultado debe ser 0

---
