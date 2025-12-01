// Expresión regular para URLs seguras
// [^\s]+ → cualquier carácter que no sea espacio
const urlSeguraRegex = /https:\/\/[^\s]+/g;

function buscarUrlsSeguras() {
    const texto = document.getElementById('texto').value;
    const resultadoDiv = document.getElementById('resultado');
    
    // Encontrar todas las URLs seguras
    const urlsSeguras = texto.match(urlSeguraRegex);
    
    if (urlsSeguras && urlsSeguras.length > 0) {
        let html = '<h3>URLs Seguras Encontradas:</h3><ul>';
        urlsSeguras.forEach(url => {
            html += `<li><a href="${url}" target="_blank">${url}</a></li>`;
        });
        html += '</ul>';
        
        resultadoDiv.innerHTML = html;
        
        console.log("URLs seguras encontradas:", urlsSeguras);
    } else {
        resultadoDiv.innerHTML = '<p>No se encontraron URLs seguras </p>';
        console.log("No se encontraron URLs seguras");
    }
}

// Probar con texto de ejemplo
function probarEjemplos() {
    const textoEjemplo = `
        Sitio seguro: https://banco.com/login
        Sitio inseguro: http://sitio.com
        API segura: https://api.datos.com/v1/users
        FTP: ftp://archivos.com
        Otro seguro: https://tienda.com/productos
    `;
    
    const urls = textoEjemplo.match(urlSeguraRegex);
    console.log("Pruebas de URLs seguras ");
    console.log("Texto:", textoEjemplo);
    console.log("URLs seguras encontradas:", urls);
}

// Ejecutamos
probarEjemplos();