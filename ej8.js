async function cargarUsuario() {
    try {
        // Usar fetch con async/await
        const response = await fetch('https://jsonplaceholder.typicode.com/users/2');
        
        if (!response.ok) {
            throw new Error('error en la respuesta del servidor');
        }
        
        const usuario = await response.json();
        
        // Mostrar en el DOM: nombre, email y ciudad
        document.getElementById('resultado').innerHTML = `
            <h3>Información del Usuario 2:</h3>
            <p><strong>Nombre:</strong> ${usuario.name}</p>
            <p><strong>Email:</strong> ${usuario.email}</p>
            <p><strong>Ciudad:</strong> ${usuario.address.city}</p>
        `;
        
        // También mostrar en consola
        console.log('usuario 2 cargado:');
        console.log('Nombre:', usuario.name);
        console.log('Email:', usuario.email);
        console.log('Ciudad:', usuario.address.city);
        
    } catch (error) {
        console.error('Error:', error);
        document.getElementById('resultado').innerHTML = `<p style="color: red;">Error: ${error.message}</p>`;
    }
}