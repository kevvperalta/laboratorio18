function cargarUsuario() {
    // obtenemos el usuario 2
    fetch('https://jsonplaceholder.typicode.com/users/2')
        .then(response => {
            if (!response.ok) {
                throw new Error('Error en la respuesta del servidor');
            }
            return response.json();
        })
        .then(usuario => {
            // mostrar en el DOM
            document.getElementById('resultado').innerHTML = `
                <h3>Informacion del usuario 2:</h3>
                <p><strong>Nombre:</strong> ${usuario.name}</p>
                <p><strong>Email:</strong> ${usuario.email}</p>
                <p><strong>Ciudad:</strong> ${usuario.address.city}</p>
            `;
            
            // en consola
            console.log('Usuario 2 cargado:');
            console.log('Nombre:', usuario.name);
            console.log('Email:', usuario.email);
            console.log('Ciudad:', usuario.address.city);
        })
        .catch(error => {
            console.error('error:', error);
            document.getElementById('resultado').innerHTML = `<p style="color: red;">Error: ${error.message}</p>`;
        });
}