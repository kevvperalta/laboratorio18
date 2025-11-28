async function cargarUsuarios() {
    try {
        // fetch con async/await 
        const response = await fetch('https://jsonplaceholder.typicode.com/users');
        
        if (!response.ok) {
            throw new Error('error en la respuesta del servidor');
        }
        
        const usuarios = await response.json();
        
        // forEach
        console.log('Nombres de usuarios:');
        usuarios.forEach(usuario => {
            console.log(usuario.name);
        });
        
        //DOM
        let html = '<h3>Nombres de Usuarios:</h3><ul>';
        usuarios.forEach(usuario => {
            html += `<li>${usuario.name}</li>`;
        });
        html += '</ul>';
        
        document.getElementById('resultado').innerHTML = html;
        
    } catch (error) {
        console.error('Error:', error);
        document.getElementById('resultado').innerHTML = `<p style="color: red;">Error: ${error.message}</p>`;
    }
}