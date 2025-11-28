function cargarUsuarios() {
    // fetch con promesas 
    
    fetch('https://jsonplaceholder.typicode.com/users')
        .then(response => {
            if (!response.ok) {
                throw new Error('Error en la respuesta del servidor');
            }
            return response.json();
        })
        .then(usuarios => {
            //  nombres en consola usando forEach
            console.log('Nombres de usuarios:');
            usuarios.forEach(usuario => {
                console.log(usuario.name);
            });
            
            // DOM
            let html = '<h3>Nombres de Usuarios:</h3><ul>';

            usuarios.forEach(usuario => {
                html += `<li>${usuario.name}</li>`;
            });
            html += '</ul>';
            
            document.getElementById('resultado').innerHTML = html;
        })
        .catch(error => {
            console.error('Error:', error);
            document.getElementById('resultado').innerHTML = `<p style="color: red;">Error: ${error.message}</p>`;
        });
}