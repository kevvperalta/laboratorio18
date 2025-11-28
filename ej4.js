async function cargarUsuario() {
    try {
        // fetch con async/await 
        const response = await fetch('https://jsonplaceholder.typicode.com/users/10');
        
        if (!response.ok) {
            throw new Error('error en la respuesta del servidor');
        }
        
        const usuario = await response.json();
        
        //consola
        console.log('Nombre:', usuario.name);
        console.log('Username:', usuario.username);
        console.log('Email:', usuario.email);
        
        // DOM
        document.getElementById('resultado').innerHTML = `
            <h3>Usuario 10:</h3>
            <p><strong>Nombre:</strong> ${usuario.name}</p>
            <p><strong>Username:</strong> ${usuario.username}</p>
            <p><strong>Email:</strong> ${usuario.email}</p>
        `;
        
    } catch (error) {
        console.error('Error:', error);
        document.getElementById('resultado').innerHTML = `<p style="color: red;">Error: ${error.message}</p>`;
    }
}