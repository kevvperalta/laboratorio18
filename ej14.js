const oracionesRegex = /[.!?]+\s*/g;

function dividirOraciones() {
    const texto = document.getElementById('texto').value;
    const resultadoDiv = document.getElementById('resultado');
    
    // dividir el texto en oraciones
    const oraciones = texto.split(oracionesRegex).filter(oracion => oracion.trim() !== '');
    
    if (oraciones.length > 0) {

        let html = '<h3>Oraciones encontradas:</h3><ol>';
        oraciones.forEach((oracion, index) => {
            html += `<li>"${oracion.trim()}"</li>`;
        });
        html += '</ol>';
        
        resultadoDiv.innerHTML = html;
        
        console.log("Oraciones encontradas:", oraciones);
    } else {
        resultadoDiv.innerHTML = '<p>No se encontraron oraciones</p>';
        console.log("No se encontraron oraciones");
    }
}

// Probamos
function probarEjemplos() {
    const textos = [
        "Hola. ¿Cómo estás? ¡Bien!",
        "Primera oración. Segunda oración. Tercera oración.",
        "Solo una oración",
        "Oración con signos múltiples??? Otra oración!!!"
    ];
    
    console.log("Pruebas de división de oraciones");
    textos.forEach(texto => {
        const oraciones = texto.split(oracionesRegex).filter(o => o.trim() !== '');
        console.log(`Texto: "${texto}"`);
        console.log("Oraciones:", oraciones);
        console.log("---");
    });
}

// Ejecutamos
probarEjemplos();