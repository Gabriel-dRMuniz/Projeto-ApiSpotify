const apiUrl = 'http://localhost:5268/api/musicas';

// Função auxiliar para gerar URL completa
const getFullUrl = (path) => `http://localhost:5268${path}`;

// Mostrar nome do arquivo selecionado
const arquivoInput = document.getElementById('arquivo');
const arquivoNome = document.getElementById('arquivoNome');
arquivoInput?.addEventListener('change', () => {
    arquivoNome.textContent = arquivoInput.files[0]?.name || "Nenhum arquivo selecionado";
});

const capaInput = document.getElementById('capa');
const capaNome = document.getElementById('capaNome');
capaInput?.addEventListener('change', () => {
    capaNome.textContent = capaInput.files[0]?.name || "Nenhum arquivo selecionado";
});

// Listar músicas
async function listarMusicas() {
    const container = document.getElementById('musicas');
    if (!container) return;
    container.innerHTML = '';

    try {
        const response = await fetch(apiUrl);
        if (!response.ok) throw new Error(`Erro HTTP! Status: ${response.status}`);
        const musicas = await response.json();

        musicas.forEach(m => {
            const card = document.createElement('div');
            card.className = 'musica-card';
            card.innerHTML = `
                <img src="${getFullUrl(m.capa)}" alt="${m.nome}">
                <div class="musica-info">
                    <h3>${m.nome}</h3>
                    <p>${m.artista}</p>
                    <p>[${m.tipo}]</p>
                    <audio controls>
                        <source src="${getFullUrl(m.link)}" type="audio/mpeg">
                        Seu navegador não suporta o elemento de áudio.
                    </audio>
                </div>
                <button class="remover-btn" onclick="removerMusica(${m.id})">Remover</button>
            `;
            container.appendChild(card);
        });

        // Centralizar título
        const h2 = document.querySelector('.musicas-section h2');
        if (h2) h2.style.textAlign = 'center';

    } catch (error) {
        console.error('Erro ao listar músicas:', error);
        alert('Não foi possível carregar as músicas.');
    }
}

// Adicionar música
async function adicionarMusica(event) {
    event.preventDefault();

    const titulo = document.getElementById('titulo')?.value;
    const artista = document.getElementById('artista')?.value;
    const tipo = document.getElementById('tipo')?.value;
    const arquivo = arquivoInput?.files[0];
    const capa = capaInput?.files[0];

    if (!titulo || !artista || !tipo || !arquivo || !capa) {
        alert('Preencha todos os campos e selecione os arquivos.');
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

        // Aceita qualquer status de sucesso 2xx
        if (response.status >= 200 && response.status < 300) {
            document.getElementById('formMusica').reset();
            arquivoNome.textContent = "Nenhum arquivo selecionado";
            capaNome.textContent = "Nenhum arquivo selecionado";
            listarMusicas();
        } else {
            const msg = await response.text();
            throw new Error(msg || `Erro HTTP! Status: ${response.status}`);
        }
    } catch (error) {
        console.error('Erro ao adicionar música:', error);
        alert('Não foi possível adicionar a música.');
    }
}

// Remover música
async function removerMusica(id) {
    try {
        const response = await fetch(`${apiUrl}/${id}`, { method: 'DELETE' });

        if (!response.ok) {
            const msg = await response.text();
            throw new Error(msg || `Erro HTTP! Status: ${response.status}`);
        }

        listarMusicas();
    } catch (error) {
        console.error('Erro ao remover música:', error);
        alert('Não foi possível remover a música. Verifique se o arquivo não está em uso.');
    }
}

// Eventos
document.getElementById('formMusica')?.addEventListener('submit', adicionarMusica);
window.addEventListener('DOMContentLoaded', listarMusicas);
