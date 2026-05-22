const jornada = [

    {
        tipo: "info",
        fase: 0,
        titulo: "O Solo da Presença",
        texto:
        "Empatia não é sobre o que você diz, mas sobre como você está. O primeiro passo é silenciar o seu 'eu' para que o outro possa aparecer."
    },

    {
        tipo: "pergunta",
        fase: 0,
        titulo: "A Escuta Profunda",
        texto:
        "Um colega diz: 'Sinto que meu trabalho não é valorizado'. Qual resposta demonstra escuta ativa?",

        options: [
            "Você devia falar com o chefe imediatamente.",
            "Parece que você sente que seu esforço não está sendo reconhecido.",
            "Isso é normal, todo mundo se sente assim às vezes."
        ],

        correct: 1
    },

    {
        tipo: "info",
        fase: 1,
        titulo: "A Sombra do Julgamento",
        texto:
        "Quando julgamos, paramos de ouvir. O julgamento é uma barreira que nos protege do desconforto de realmente sentir a dor alheia."
    },

    {
        tipo: "pergunta",
        fase: 1,
        titulo: "Validação vs. Concordância",
        texto:
        "Alguém expressa uma opinião que você discorda, mas está visivelmente abalada. O que é agir com empatia?",

        options: [
            "Corrigir o erro dela.",
            "Debater o ponto de vista.",
            "Reconhecer a emoção dela, mesmo sem concordar com os fatos."
        ],

        correct: 2
    },

    {
        tipo: "info",
        fase: 2,
        titulo: "Vulnerabilidade",
        texto:
        "A empatia exige vulnerabilidade. Para se conectar com a dor de alguém, você precisa acessar algo em si mesmo que conheça esse sentimento."
    },

    {
        tipo: "pergunta",
        fase: 2,
        titulo: "O Conselho Indesejado",
        texto:
        "Por que dar conselhos imediatos pode ser um bloqueio empático?",

        options: [
            "Porque você pode errar.",
            "Porque tira do outro a chance de ser ouvido e processar a dor.",
            "Porque é proibido."
        ],

        correct: 1
    },

    {
        tipo: "info",
        fase: 3,
        titulo: "Ressonância Emocional",
        texto:
        "Diferente da simpatia, que olha de cima com pena, a empatia olha de dentro com igualdade."
    },

    {
        tipo: "pergunta",
        fase: 3,
        titulo: "Manutenção da Conexão",
        texto:
        "Como manter a empatia em momentos de estresse alto?",

        options: [
            "Focar na sua respiração e na necessidade do outro.",
            "Resolver o problema rápido.",
            "Ignorar seus sentimentos."
        ],

        correct: 0
    }

];

let indexAtual = 0;

/* ========================================= */
/* ATUALIZAR TELA */
/* ========================================= */

function atualizarTela() {

    const item = jornada[indexAtual];

    const container =
        document.getElementById('card-container');

    /* fade suave */

    container.style.opacity = 0;

    setTimeout(() => {

        /* INFO */

        if (item.tipo === "info") {

            container.innerHTML = `
                <h2>${item.titulo}</h2>

                <p>${item.texto}</p>

                <button onclick="proximo()">
                    Continuar
                </button>
            `;
        }

        /* PERGUNTAS */

        else {

            container.innerHTML = `

                <h2>${item.titulo}</h2>

                <p>${item.texto}</p>

                <div class="grupo-botoes">

                    ${item.options.map((opt, i) => `

                        <button
                            onclick="verificar(${i})">

                            ${opt}

                        </button>

                    `).join('')}

                </div>

            `;
        }

        /* fade in */

        container.style.opacity = 1;

    }, 350);

    atualizarArvore(item.fase);
}

/* ========================================= */
/* ÁRVORE */
/* ========================================= */

function atualizarArvore(fase) {

    const imagens =
        document.querySelectorAll('.imagem-arvore');

    imagens.forEach((img, i) => {

        img.classList.toggle(
            'active',
            i === fase
        );
    });
}

/* ========================================= */
/* RESPOSTAS */
/* ========================================= */

function verificar(i) {

    const item = jornada[indexAtual];

    const botoes =
        document.querySelectorAll('.grupo-botoes button');

    /* RESPOSTA CORRETA */

    if (i === item.correct) {

        botoes[i].style.transform =
            "scale(1.04)";

        criarExplosaoDeBrilho();

        setTimeout(() => {

            proximo();

        }, 500);
    }

    /* RESPOSTA ERRADA */

    else {

        botoes[i].style.background =
            "#BF6A5E";

        botoes[i].style.transform =
            "translateX(-4px)";

        setTimeout(() => {

            botoes[i].style.background = "";

            botoes[i].style.transform = "";

        }, 400);
    }
}

/* ========================================= */
/* PRÓXIMO */
/* ========================================= */

function proximo() {

    indexAtual++;

    if (indexAtual < jornada.length) {

        atualizarTela();
    }

    else {

        abrirModalFinal();
    }
}

/* ========================================= */
/* MODAL FINAL */
/* ========================================= */

function abrirModalFinal() {

    document
        .getElementById('modal-final')
        .classList
        .remove('hidden');

    document
        .getElementById('mensagem-final')
        .innerHTML = `

        <em>
            "A compreensão é a única forma de paz."
        </em>

        <br><br>

        <strong>
            Desafio:
        </strong>

        Pratique a escuta ativa hoje
        por 5 minutos sem dar conselhos.
    `;
}

/* ========================================= */
/* BRILHOS */
/* ========================================= */

function iniciarBrilhos() {

    const container =
        document.querySelector('.particulas');

    function criarBrilho() {

        const brilho =
            document.createElement('div');

        brilho.classList.add('brilho');

        brilho.style.left =
            45 + Math.random() * 10 + '%';

        brilho.style.top =
            55 + Math.random() * 20 + '%';

        const size =
            4 + Math.random() * 10;

        brilho.style.width =
            size + 'px';

        brilho.style.height =
            size + 'px';

        brilho.style.animationDuration =
            4 + Math.random() * 4 + 's';

        container.appendChild(brilho);

        setTimeout(() => {

            brilho.remove();

        }, 8000);
    }

    setInterval(criarBrilho, 450);
}

/* ========================================= */
/* EXPLOSÃO AO ACERTAR */
/* ========================================= */

function criarExplosaoDeBrilho() {

    const container =
        document.querySelector('.particulas');

    for (let i = 0; i < 18; i++) {

        const brilho =
            document.createElement('div');

        brilho.classList.add('brilho');

        brilho.style.left =
            48 + Math.random() * 4 + '%';

        brilho.style.top =
            60 + Math.random() * 5 + '%';

        const size =
            6 + Math.random() * 10;

        brilho.style.width =
            size + 'px';

        brilho.style.height =
            size + 'px';

        brilho.style.animationDuration =
            2 + Math.random() * 2 + 's';

        container.appendChild(brilho);

        setTimeout(() => {

            brilho.remove();

        }, 4000);
    }
}

/* ========================================= */
/* INICIAR */
/* ========================================= */

window.addEventListener('load', () => {

    atualizarTela();

    iniciarBrilhos();

});