// Expresión regular para contraseña fuerte:
const passwordRegex = /^(?=.*[A-Z])(?=.*[a-z])(?=.*\d).{8,}$/;

function validarPassword() {
    const password = document.getElementById('password').value;
    const resultadoDiv = document.getElementById('resultado');
    
    const esValida = passwordRegex.test(password);
    
    if (esValida) {
        resultadoDiv.innerHTML = `<p style="color: green;"> Contraseña válida</p>`;
        console.log("Contraseña válida:", password);
    } else {
        resultadoDiv.innerHTML = `
            <p> Contraseña inválida</p>
        `;
        console.log("Contraseña inválida:", password);
    }
}

// Probamos
function probarEjemplos() {
    const ejemplos = [
        "Password123",  // válida
        "password123",  // inválida (sin mayuscula)
        "PASSWORD123",  // inválida (sin minuscula)
        "Password",     // inválida (sin numero)
        "Pass1",        // inválida (menos de 8 caracteres)
        "P@ssw0rd!",    // válida (con caracteres especiales)
    ];
    
    console.log(" Pruebas de contraseñas ");
    ejemplos.forEach(password => {
        const esValida = passwordRegex.test(password);
        console.log(`"${password}" -> ${esValida ? 'VÁLIDA' : 'INVÁLIDA'}`);
    });
}

// Ejecutamos
probarEjemplos();