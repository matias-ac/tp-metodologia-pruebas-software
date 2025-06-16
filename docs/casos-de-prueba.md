# Casos de prueba

Este documento incluye casos de prueba unitarios y de integración.

---
## ejemplo: test case 01

- módulo: 
- método/función bajo prueba:
- tipo de prueba: 
- descripción: 
- precondiciones: 
- datos de entrada:
- pasos a ejecutar:
- resultado esperado: 

---
# Test Case 01

- módulo: src/utils/calculations.ts
- método/función bajo prueba: calculateTotalIncome
- tipo de prueba: unitaria
- descripción: verificar que retorna 0 cuando recibe una lista de transacciones vacía
- precondiciones: tener un array de tipo Transaction vacío
- datos de entrada: array de tipo Transaction vacío
- pasos a ejecutar: llamar a la función calculateTotalIncome pasándole el array de tipo Transaction vacío
- resultado esperado: el resultado debe ser 0

---
# Test Case 02

- módulo: src/utils/calculations.ts
- método/función bajo prueba: calculateTotalIncome
- tipo de prueba: unitaria
- descripción: verificar que retorna 0 cuando recibe una lista de transacciones que sólo tiene 2 gastos
- precondiciones: tener un array de tipo Transaction que contenga 2 elementos de tipo "expense"
- datos de entrada: array de tipo Transaction con 2 elementos de tipo "expense"
- pasos a ejecutar: llamar a la función calculateTotalIncome pasándole el array de tipo Transaction con 2 elementos de tipo "expense"
- resultado esperado: el resultado debe ser 0

---
# Test Case 03

- módulo: src/utils/calculations.ts
- método/función bajo prueba: calculateTotalBalance
- tipo de prueba: unitaria
- descripción: verificar que retorna 100 cuando recibe una lista de transacciones que sólo tiene 2 gastos
- precondiciones: tener un array de tipo Transaction que contenga 2 elementos de tipo "expense"
- datos de entrada: array de tipo Transaction con 2 elementos de tipo "expense"
- pasos a ejecutar: llamar a la función calculateTotalIncome pasándole el array de tipo Transaction con 2 elementos de tipo "expense"
- resultado esperado: el resultado debe ser 0

---

