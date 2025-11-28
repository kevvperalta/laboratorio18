function cargarUsuario() {

    // Usar fetch con promesas para obtener usuario 10
    fetch('https://jsonplaceholder.typicode.com/users/10')
        .then(response => {
            if (!response.ok) {
                throw new Error('Error en la respuesta del servidor');
            }
            return response.json();
        })

        .then(usuario => {
            //en consola
            console.log('Nombre:', usuario.name);
            console.log('Username:', usuario.username);
            console.log('Email:', usuario.email);
            
            //  en el DOM
            document.getElementById('resultado').innerHTML = `
                <h3>Usuario 10:</h3>
                <p><strong>Nombre:</strong> ${usuario.name}</p>
                <p><strong>Username:</strong> ${usuario.username}</p>
                <p><strong>Email:</strong> ${usuario.email}</p>
            `;
        })
        .catch(error => {
            console.error('Error:', error);
            document.getElementById('resultado').innerHTML = `<p style="color: red;">Error: ${error.message}</p>`;
        });
}