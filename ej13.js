const etiquetasHtmlRegex = /<[^>]*>/g;

function quitarEtiquetas() {
    const textoConHtml = document.getElementById('texto').value;
    const resultadoDiv = document.getElementById('resultado');
    
    // Quitar todas las etiquetas HTML
    const textoSinHtml = textoConHtml.replace(etiquetasHtmlRegex, '');
    
    resultadoDiv.innerHTML = `
        <h3>Texto original (con HTML):</h3>
        <pre>${textoConHtml}</pre>
        
        <h3>Texto limpio (sin HTML):</h3>
        <pre>${textoSinHtml}</pre>
    `;
    
    console.log("Texto original:", textoConHtml);
    console.log("Texto sin HTML:", textoSinHtml);
}

// Probamos
function probarEjemplos() {
    const ejemplos = [
        "<h1>Hola</h1>",
        "<p>Texto <strong>importante</strong></p>",
        "<div class='test'><span>Contenido</span></div>",
        "Texto normal sin etiquetas"
    ];
    
    console.log("pruebas de quitar etiquetas HTML");
    ejemplos.forEach(texto => {
        const textoLimpio = texto.replace(etiquetasHtmlRegex, '');
        console.log(`"${texto}" -> "${textoLimpio}"`);
    });
}

// Ejecutamos
probarEjemplos();