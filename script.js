// ===============================
// BuscaWeb
// Desenvolvido por Dayane Cardozo
// ===============================

const campoPesquisa = document.getElementById("pesquisa");
const btnPesquisar = document.getElementById("btnPesquisar");
const btnSorte = document.getElementById("btnSorte");

// Foco automático
window.onload = function () {
    campoPesquisa.focus();
};

// Função pesquisar
function pesquisar() {

    const texto = campoPesquisa.value.trim();

    if (texto === "") {
        alert("Digite algo para pesquisar.");
        campoPesquisa.focus();
        return;
    }

    // Abre a pesquisa utilizando o Bing
    window.open(
        "https://www.bing.com/search?q=" + encodeURIComponent(texto),
        "_blank"
    );

}

// Botão Pesquisar
btnPesquisar.addEventListener("click", pesquisar);

// Enter
campoPesquisa.addEventListener("keydown", function (event) {

    if (event.key === "Enter") {

        event.preventDefault();

        pesquisar();

    }

});

// Estou com sorte
btnSorte.addEventListener("click", function () {

    const texto = campoPesquisa.value.trim();

    if (texto === "") {

        alert("Digite algo para pesquisar.");
        campoPesquisa.focus();
        return;

    }

    window.open(
        "https://www.bing.com/search?q=" + encodeURIComponent(texto),
        "_blank"
    );

});

// ESC limpa o campo
document.addEventListener("keydown", function (event) {

    if (event.key === "Escape") {

        campoPesquisa.value = "";
        campoPesquisa.focus();

    }

});

// Animação ao digitar
campoPesquisa.addEventListener("input", function () {

    if (campoPesquisa.value.length > 0) {

        campoPesquisa.style.borderColor = "#1a73e8";

    } else {

        campoPesquisa.style.borderColor = "#dcdcdc";

    }

});
