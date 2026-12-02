
// 1. CAPTURA DOS ELEMENTOS DO HTML

const formulario = document.getElementById('formulario');

const campoNome = document.getElementById('campo-nome');

const mensagemStatus = document.getElementById('mensagem-status');

const resultado = document.getElementById('resultado');

const nomePersonagem = document.getElementById('nome-personagem');

const imagemPersonagem = document.getElementById('imagem-personagem');

const genero = document.getElementById('genero');

const ki = document.getElementById('ki');

const maxKi = document.getElementById('max-ki');

const raca = document.getElementById('raca');

const afiliacao = document.getElementById('afiliacao');


// 2. EVENTO DE BUSCA

formulario.addEventListener('submit', async (evento) => {

    evento.preventDefault();

    // Pega o nome digitado
    const nome = campoNome.value.trim();

    // Verifica se o campo está vazio
    if (nome === '') {
        mensagemStatus.textContent = 'Digite o nome de um personagem.';
        resultado.style.display = 'none';
        return;
    }

    // Monta a URL da API
    const url = `https://dragonball-api.com/api/characters?name=${encodeURIComponent(nome)}`;

    try {

        mensagemStatus.textContent = 'Buscando personagem...';

        resultado.style.display = 'none';

        // Faz a requisição para a API
        const resposta = await fetch(url);

        // Converte a resposta para JSON
        const dados = await resposta.json();

        // Verifica se encontrou algum personagem
        if (!Array.isArray(dados) || dados.length === 0) {

            mensagemStatus.textContent = 'Personagem não encontrado!';

            return;
        }

        // Pega o primeiro personagem encontrado
        const personagem = dados[0];

        // Preenche as informações na tela
        nomePersonagem.textContent = personagem.name;

        genero.textContent = personagem.gender || 'Não informado';

        ki.textContent = personagem.ki || 'Não informado';

        maxKi.textContent = personagem.maxKi || 'Não informado';

        raca.textContent = personagem.race || 'Não informado';

        afiliacao.textContent = personagem.affiliation || 'Não informado';

        // Exibe a imagem do personagem
        imagemPersonagem.src = personagem.image;

        imagemPersonagem.alt = personagem.name;

        // Mostra o resultado
        resultado.style.display = 'block';

        mensagemStatus.textContent = '';

    } catch (erro) {

        console.error('Erro ao consultar a API:', erro);

        mensagemStatus.textContent = 'Erro ao conectar com a API.';

        resultado.style.display = 'none';

    }

});
