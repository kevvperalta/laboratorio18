// Importar  multiplicacionDivision
import multiplicar from './multiplicacionDivision.js';

// Importar exportaciones nombradas
import { sumar, restar } from './sumaResta.js';
import { dividir } from './multiplicacionDivision.js';

// Ejecutar las operaciones y mostrar resultados
const resultadoDiv = document.getElementById('resultado');
let resultadosHTML = '<h3>Resultados de Operaciones:</h3>';

// Suma
const resultadoSuma = sumar(10, 5);
resultadosHTML += `<p>10 + 5 = ${resultadoSuma}</p>`;
console.log('Suma:', resultadoSuma);

// Resta
const resultadoResta = restar(10, 5);
resultadosHTML += `<p>10 - 5 = ${resultadoResta}</p>`;
console.log('Resta:', resultadoResta);

// Multiplicación
const resultadoMultiplicacion = multiplicar(10, 5);
resultadosHTML += `<p>10 * 5 = ${resultadoMultiplicacion}</p>`;
console.log('Multiplicación:', resultadoMultiplicacion);

// División con manejo de errores
try {
    const resultadoDivision = dividir(10, 5);
    resultadosHTML += `<p>10 / 5 = ${resultadoDivision}</p>`;
    console.log('División:', resultadoDivision);
    
    // Probar división por cero
    dividir(10, 0);
} catch (error) {
    resultadosHTML += `<p style="color: red;">Error en división: ${error.message}</p>`;
    console.log('Error en división:', error.message);
}

// Mostrar todos los resultados en el DOM
resultadoDiv.innerHTML = resultadosHTML;