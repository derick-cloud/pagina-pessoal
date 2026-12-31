// ===== Menu hambúrguer =====
// O HTML cria o botão e os links, o CSS decide a aparência,
// e este arquivo só controla QUANDO o menu abre e fecha.

// 1. Buscar no HTML os elementos que vamos controlar
const navBar = document.querySelector("#nav-bar");
const botaoMenu = document.querySelector("#botao-menu");
const menuLinks = document.querySelector("#menu-links");

// 2. Funções que mudam o estado do menu
function alternarMenu() {
    // toggle coloca a classe se ela não existe e tira se ela existe.
    // Ele devolve true (colocou = abriu) ou false (tirou = fechou).
    const estaAberto = menuLinks.classList.toggle("aberto");

    // Avisa os leitores de tela. O CSS também usa isso para desenhar o "X".
    botaoMenu.setAttribute("aria-expanded", estaAberto);
}

function fecharMenu() {
    menuLinks.classList.remove("aberto");
    botaoMenu.setAttribute("aria-expanded", false);
}

// 3. Eventos: o que fazer quando algo acontece na página

// Clique no botão (Enter e Espaço também funcionam, por ser um <button>)
botaoMenu.addEventListener("click", alternarMenu);

// Clique em um link do menu: fecha e o navegador rola até a seção
menuLinks.addEventListener("click", function (evento) {
    if (evento.target.closest("a")) {
        fecharMenu();
    }
});

// Clique fora da barra de navegação
document.addEventListener("click", function (evento) {
    if (!navBar.contains(evento.target)) {
        fecharMenu();
    }
});

// Tecla Escape: fecha e devolve o foco para o botão
document.addEventListener("keydown", function (evento) {
    if (evento.key === "Escape" && menuLinks.classList.contains("aberto")) {
        fecharMenu();
        botaoMenu.focus();
    }
});

// Ao passar de celular para tela maior (ou o contrário), recomeça fechado.
// O valor 601px deve ser igual ao da media query do style.css.
const telaMaior = window.matchMedia("(min-width: 601px)");
telaMaior.addEventListener("change", fecharMenu);

// ===== Seção ativa na navegação =====
const links = [...menuLinks.querySelectorAll("a")];
const secoes = [...document.querySelectorAll(".card, #contato")];

function destacarSecao() {
    const limite = Math.max(navBar.offsetHeight + 24, window.innerHeight * 0.32);
    const visiveis = secoes.filter(secao => {
        const caixa = secao.getBoundingClientRect();
        return caixa.top <= limite && caixa.bottom > navBar.offsetHeight;
    });

    // Em uma mesma linha, prioriza o cartão escolhido pelo visitante.
    const escolhida = visiveis.find(secao => "#" + secao.id === location.hash);
    const noFim = window.scrollY > 0 &&
        window.scrollY + window.innerHeight >= document.documentElement.scrollHeight - 2;
    let atual = escolhida || visiveis.at(-1);
    if (noFim && (!escolhida || escolhida.getBoundingClientRect().top < navBar.offsetHeight)) {
        atual = document.getElementById("contato");
    }

    for (const link of links) {
        if (atual && link.hash === "#" + atual.id) {
            link.setAttribute("aria-current", "location");
        } else {
            link.removeAttribute("aria-current");
        }
    }
}

window.addEventListener("scroll", destacarSecao, { passive: true });
window.addEventListener("resize", destacarSecao);
window.addEventListener("hashchange", destacarSecao);
window.addEventListener("load", destacarSecao);
destacarSecao();
