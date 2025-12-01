// Exportación por defecto para multiplicar
export default function multiplicar(a, b) {
    return a * b;
}

// Exportación nombrada para dividir
export function dividir(a, b) {
    if (b === 0) {
        throw new Error("No se puede dividir entre cero");
    }
    return a / b;
}