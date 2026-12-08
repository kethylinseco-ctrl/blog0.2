
// ======================================
// AMAZÔNIA ANIMAL
// Funcionalidades em JavaScript
// ======================================


// 1. TROCA DE TEMA CLARO E ESCURO

const botaoTema = document.getElementById("tema-btn");
const corpo = document.body;

// Recupera o tema salvo no navegador
const temaSalvo = localStorage.getItem("tema");

if (temaSalvo === "escuro") {
    corpo.classList.add("tema-escuro");
}

function atualizarBotaoTema() {
    const escuro = corpo.classList.contains("tema-escuro");

    botaoTema.textContent = escuro
        ? "☀️ Tema claro"
        : "🌙 Tema escuro";

    botaoTema.setAttribute("aria-pressed", String(escuro));
}

atualizarBotaoTema();

botaoTema.addEventListener("click", function () {

    corpo.classList.toggle("tema-escuro");

    const temaAtual = corpo.classList.contains("tema-escuro")
        ? "escuro"
        : "claro";

    localStorage.setItem("tema", temaAtual);

    atualizarBotaoTema();
});


// 2. SISTEMA DE CURTIDAS

const botoesCurtir = document.querySelectorAll(".curtir-btn");

function recuperarCurtidas() {
    try {
        return JSON.parse(localStorage.getItem("curtidas")) || {};
    } catch {
        return {};
    }
}

let curtidas = recuperarCurtidas();

// Atualiza os contadores na página
function atualizarCurtidas() {

    botoesCurtir.forEach(function (botao) {

        const animal = botao.dataset.animal;
        const contador = botao.querySelector(".contador");

        contador.textContent = curtidas[animal] || 0;

    });
}

atualizarCurtidas();

// Adiciona uma curtida ao clicar
botoesCurtir.forEach(function (botao) {

    botao.addEventListener("click", function () {

        const animal = botao.dataset.animal;

        curtidas[animal] = (curtidas[animal] || 0) + 1;

        localStorage.setItem(
            "curtidas",
            JSON.stringify(curtidas)
        );

        atualizarCurtidas();

    });

});


// 3. SISTEMA DE COMENTÁRIOS

const formulario = document.getElementById("form-comentario");
const campoNome = document.getElementById("nome");
const campoMensagem = document.getElementById("mensagem");
const listaComentarios = document.getElementById("comentarios-lista");

function recuperarComentarios() {

    try {
        const dados = JSON.parse(localStorage.getItem("comentarios"));

        return Array.isArray(dados) ? dados : [];

    } catch {
        return [];
    }

}

let comentarios = recuperarComentarios();


// Exibe os comentários publicados
function mostrarComentarios() {

    listaComentarios.replaceChildren();

    if (comentarios.length === 0) {

        const aviso = document.createElement("p");

        aviso.className = "sem-comentarios";
        aviso.textContent = "Nenhum comentário publicado ainda.";

        listaComentarios.appendChild(aviso);

        return;
    }

    comentarios.forEach(function (comentario) {

        const cartao = document.createElement("article");
        cartao.className = "comentario-card";

        const autor = document.createElement("strong");
        autor.textContent = "👤 " + comentario.nome;

        const mensagem = document.createElement("p");
        mensagem.textContent = comentario.mensagem;

        const data = document.createElement("span");
        data.className = "data-comentario";
        data.textContent = comentario.data;

        cartao.appendChild(autor);
        cartao.appendChild(mensagem);
        cartao.appendChild(data);

        listaComentarios.appendChild(cartao);

    });

}


// Publica um novo comentário
formulario.addEventListener("submit", function (evento) {

    evento.preventDefault();

    const nome = campoNome.value.trim();
    const mensagem = campoMensagem.value.trim();

    if (nome.length === 0 || mensagem.length === 0) {

        alert("Preencha seu nome e seu comentário!");

        return;
    }

    const novoComentario = {

        nome: nome,

        mensagem: mensagem,

        data: new Date().toLocaleString("pt-BR")

    };

    comentarios.unshift(novoComentario);

    try {

        localStorage.setItem(
            "comentarios",
            JSON.stringify(comentarios)
        );

    } catch {

        comentarios.shift();

        alert("Não foi possível salvar o comentário neste navegador.");

        return;
    }

    mostrarComentarios();

    formulario.reset();

    alert("Comentário publicado com sucesso!");

});


// Inicializa os comentários salvos
mostrarComentarios();
