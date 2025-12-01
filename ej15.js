const fechaRegex = /^(0[1-9]|[12][0-9]|3[01])\/(0[1-9]|1[0-2])\/\d{4}$/;

function validarFecha() {
    const fecha = document.getElementById('fecha').value;
    const resultadoDiv = document.getElementById('resultado');
    
    const esValida = fechaRegex.test(fecha);
    
    if (esValida) {

        // Validacion para dias del mes
        const [dia, mes, año] = fecha.split('/').map(Number);
        const esFechaReal = validarDiasDelMes(dia, mes, año);
        
        if (esFechaReal) {
            resultadoDiv.innerHTML = `<p> Fecha válida: ${fecha}</p>`;
            console.log("Fecha válida:", fecha);
        } else {
            resultadoDiv.innerHTML = `<p>Fecha inválida: ${fecha} (días del mes incorrectos)</p>`;
            console.log("Fecha inválida (días del mes):", fecha);
        }
    } else {
        resultadoDiv.innerHTML = `
            <p> Formato de fecha inválido</p>
            <p>El formato debe ser: dd/mm/yyyy</p>
            <p>Ejemplo: 25/12/2023</p>
        `;
        console.log("Formato de fecha inválido:", fecha);
    }
}

// Funcion para validar días del mes (considerando años bisiestos)
function validarDiasDelMes(dia, mes, año) {

    const diasEnMes = [31, 28, 31, 30, 31, 30, 31, 31, 30, 31, 30, 31];
    
    // ajustar febrero para años bisiestos
    if (mes === 2) {
        const esBisiesto = (año % 4 === 0 && año % 100 !== 0) || (año % 400 === 0);
        if (esBisiesto) {
            return dia <= 29;
        }
    }
    
    return dia <= diasEnMes[mes - 1];
}

// Probamos
function probarEjemplos() {
    const ejemplos = [
        "25/12/2023",  // válida
        "31/02/2023",  // inválida (febrero no tiene 31)
        "15/13/2023",  // inválida (mes incorrecto)
        "5/5/2023",    // inválida (formato incorrecto)
        "29/02/2024",  // válida (año bisiesto)
        "29/02/2023",  // inválida (no bisiesto)
        "31/04/2023",  // inválida (abril tiene 30 días)
        "25-12-2023",  // inválida (formato incorrecto)
    ];
    
    console.log("=== Pruebas de validación de fechas ===");
    ejemplos.forEach(fecha => {
        const esValidaFormato = fechaRegex.test(fecha);
        let mensaje = `"${fecha}" -> ${esValidaFormato ? 'VÁLIDA' : 'INVÁLIDA'}`;
        
        if (esValidaFormato) {
            const [dia, mes, año] = fecha.split('/').map(Number);
            const esFechaReal = validarDiasDelMes(dia, mes, año);
            mensaje += esFechaReal ? ' (fecha real)' : ' (fecha no real)';
        }
        
        console.log(mensaje);
    });
}

// Ejecutamos
probarEjemplos();