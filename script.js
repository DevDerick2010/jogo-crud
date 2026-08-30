let jogadores = [];

let mapa = document.getElementById("mapa");

let lista = document.getElementById("jogadores");

let formulario = document.getElementById("formulario");

let contador = document.getElementById("contador");


// CARREGAR DADOS SALVOS

let dados = localStorage.getItem("jogadores");

if (dados) {

    jogadores = JSON.parse(dados);

}


// CADASTRAR JOGADOR

formulario.addEventListener("submit", function(event) {

    event.preventDefault();


    let nome = document.getElementById("nome").value;

    let velocidade =
        Number(document.getElementById("velocidade").value);

    let cor = document.getElementById("cor").value;


    let jogador = {

        id: Date.now(),

        nome: nome,

        velocidade: velocidade,

        cor: cor,

        x: Math.random() * 85 + 5,

        y: Math.random() * 75 + 10,

        dx: 1,

        dy: 1

    };


    jogadores.push(jogador);


    mostrarJogadores();


    formulario.reset();

});


// MOSTRAR JOGADORES

function mostrarJogadores() {

    lista.innerHTML = "";


    // Remove apenas os personagens antigos

    let personagens =
        document.querySelectorAll(".personagem");

    personagens.forEach(function(personagem) {

        personagem.remove();

    });


    contador.innerText = jogadores.length;


    for (let jogador of jogadores) {

        criarPersonagem(jogador);

        criarLista(jogador);

    }

}


// CRIAR PERSONAGEM

function criarPersonagem(jogador) {

    let personagem =
        document.createElement("div");


    personagem.className = "personagem";


    personagem.style.backgroundColor =
        jogador.cor;


    personagem.style.left =
        jogador.x + "%";


    personagem.style.top =
        jogador.y + "%";


    personagem.title =
        jogador.nome;


    personagem.innerHTML = `

        👤

        <div class="nome-personagem">
            ${jogador.nome}
        </div>

    `;


    mapa.appendChild(personagem);

}


// CRIAR ITEM DA LISTA

function criarLista(jogador) {

    let item =
        document.createElement("div");


    item.className = "jogador";


    item.innerHTML = `

        <div class="info">

            <div
                class="cor-jogador"
                style="background-color: ${jogador.cor}"
            ></div>

            <div>

                <div class="nome">
                    ${jogador.nome}
                </div>

                <div class="velocidade">
                    ⚡ Velocidade: ${jogador.velocidade}
                </div>

            </div>

        </div>


        <div class="botoes">

            <button
                class="editar"
                onclick="editar(${jogador.id})"
            >
                ✏️
            </button>


            <button
                class="excluir"
                onclick="excluir(${jogador.id})"
            >
                🗑️
            </button>

        </div>

    `;


    lista.appendChild(item);

}


// EDITAR

function editar(id) {

    let jogador = jogadores.find(function(j) {

        return j.id === id;

    });


    let novoNome =
        prompt(
            "Digite o novo nome:",
            jogador.nome
        );


    if (novoNome == null) {

        return;

    }


    let novaVelocidade =
        prompt(
            "Digite a nova velocidade de 1 a 5:",
            jogador.velocidade
        );


    if (novaVelocidade == null) {

        return;

    }


    jogador.nome = novoNome;

    jogador.velocidade =
        Number(novaVelocidade);


    mostrarJogadores();

}


// EXCLUIR

function excluir(id) {

    let resposta =
        confirm("Deseja excluir este jogador?");


    if (resposta == false) {

        return;

    }


    jogadores =
        jogadores.filter(function(jogador) {

            return jogador.id != id;

        });


    mostrarJogadores();

}


// SALVAR

function salvar() {

    localStorage.setItem(
        "jogadores",
        JSON.stringify(jogadores)
    );


    alert("Jogadores salvos com sucesso!");

}


// MOVIMENTAÇÃO

function andar() {

    let personagens =
        document.querySelectorAll(".personagem");


    for (let i = 0; i < jogadores.length; i++) {

        let jogador = jogadores[i];


        jogador.x +=
            jogador.dx *
            jogador.velocidade *
            0.025;


        jogador.y +=
            jogador.dy *
            jogador.velocidade *
            0.025;


        // LIMITE LATERAL

        if (jogador.x >= 95 ||
            jogador.x <= 0) {

            jogador.dx *= -1;

        }


        // LIMITE VERTICAL

        if (jogador.y >= 90 ||
            jogador.y <= 0) {

            jogador.dy *= -1;

        }


        // ATUALIZA POSIÇÃO

        if (personagens[i]) {

            personagens[i].style.left =
                jogador.x + "%";

            personagens[i].style.top =
                jogador.y + "%";

        }

    }


    requestAnimationFrame(andar);

}


// INICIAR O PROGRAMA

mostrarJogadores();

andar();