// deterctar clique em h3 da lista
// exibir paragrafo
// possibilitar que feche paragrafo
// possibilitar abrir mais de um de uma vez

var perguntas = document.getElementsByClassName("faqPerg")

// começa pela primeira pergunta (0 pois o índice é 0), enquanto houver perguntas, passa para a próxima
// for é uma estrutura de repetição, determina quantas vezes ação será executada
// nesse trecho adicionamos um evento de toque a cada pergunta (percorre a cada pergunta)
for (let i = 0; i < perguntas.length; i++) {

    // seleciona pergunta específica e coloca um evento de click nela, registra todas as vezes que tal evento ocorrer
    perguntas[i].addEventListener("click", function(event) {

        // todas as ações aqui serão executadas quando o usuário clicar em uma pergunta

       // pega o elemento pai (li), entra nele e pega o filho (p), onde está a resposta (relaciona pergunta com resposta)
       var parentLi = event.target.parentElement // target identifica qual elemento recebeu o clique
       var childrenP = parentLi.querySelector(".faqResp")
       var childrenSpan = parentLi.querySelector(".faqIcon")

       // se elemento estiver invisível, deixe visível, se não, deixe invisível
       if (getComputedStyle(childrenP).display == "none") {
            childrenP.style.display = "block";
            childrenP.classList.add("aberto");
            childrenSpan.innerText = "X";
        } else {
            childrenP.classList.remove("aberto");
            childrenP.style.display = "none";
            childrenSpan.innerText = "+";
        }
    })

    function selecionado() {
        var itens = document.querySelectorAll("li");

        itens.forEach(item => {
            item.addEventListener("click", () => {
                item.classList.toggle("selecionado");
            });
        });
    }

    selecionado()
}

// 1. Identificar a pergunta clicada.
// 2. Subir até o elemento pai.
// 3. Encontrar o parágrafo dentro desse elemento pai.
// 4. Alterar a visibilidade do parágrafo.


