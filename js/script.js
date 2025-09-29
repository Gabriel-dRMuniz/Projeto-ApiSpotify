const apiUrl = 'http://localhost:5268/api/musicas';

// Listar músicas
async function listarMusicas() {
    const container = document.getElementById('musicas');
    container.innerHTML = '';

    try {
        const response = await fetch(apiUrl);
        if (!response.ok) throw new Error(`Erro HTTP! Status: ${response.status}`);
        const musicas = await response.json();

        musicas.forEach(m => {
            const card = document.createElement('div');
            card.className = 'musica-card';
            card.innerHTML = `
                <img src="http://localhost:5268/uploads/${m.capa}" alt="${m.titulo}">
                <h3>${m.titulo}</h3>
                <p>${m.artista}</p>
                <p>[${m.tipo}]</p>
                <audio controls>
                    <source src="http://localhost:5268/uploads/${m.arquivo}" type="audio/mpeg">
                    Seu navegador não suporta o elemento de áudio.
                </audio>
                <button onclick="removerMusica(${m.id})">Remover</button>
            `;
            container.appendChild(card);
        });
    } catch (error) {
        console.error('Erro ao listar músicas:', error);
        alert('Não foi possível carregar as músicas.');
    }
}

// Adicionar música
async function adicionarMusica(event) {
    event.preventDefault();

    const titulo = document.getElementById('titulo').value;
    const artista = document.getElementById('artista').value;
    const tipo = document.getElementById('tipo').value;
    const arquivo = document.getElementById('arquivo').files[0];
    const capa = document.getElementById('capa').files[0];

    if (!arquivo || !capa) {
        alert('Selecione um arquivo de música e uma capa.');
        return;
    }

    const formData = new FormData();
    formData.append('titulo', titulo);
    formData.append('artista', artista);
    formData.append('tipo', tipo);
    formData.append('arquivo', arquivo);
    formData.append('capa', capa);

    try {
        const response = await fetch(apiUrl, { method: 'POST', body: formData });
        if (!response.ok) throw new Error(`Erro HTTP! Status: ${response.status}`);

        document.getElementById('formMusica').reset();
        listarMusicas();
    } catch (error) {
        console.error('Erro ao adicionar música:', error);
        alert('Não foi possível adicionar a música.');
    }
}

// Remover música
async function removerMusica(id) {
    try {
        const response = await fetch(`${apiUrl}/${id}`, { method: 'DELETE' });
        if (!response.ok) throw new Error(`Erro HTTP! Status: ${response.status}`);
        listarMusicas();
    } catch (error) {
        console.error('Erro ao remover música:', error);
        alert('Não foi possível remover a música.');
    }
}

document.getElementById('formMusica').addEventListener('submit', adicionarMusica);
window.onload = listarMusicas;
