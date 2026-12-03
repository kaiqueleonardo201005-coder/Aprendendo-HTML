const btnInicio = document.querySelector(".Inicio");
const btnSobre = document.querySelector(".Sobre");
const btnVoltar = document.querySelector(".voltar");
const btnEaster = document.querySelector(".easter");

if (btnInicio) {
    btnInicio.addEventListener("click", () => {
        window.location.href = "index.html";
    });
}

if (btnSobre) {
    btnSobre.addEventListener("click", () => {
        window.location.href = "sobre.html";
    });
}

if (btnVoltar) {
    btnVoltar.addEventListener("click", () => {
        window.location.href = "index.html";
    });
}

if (btnEaster) {
    btnEaster.addEventListener("click", () => {
        window.location.href = "easter-egg.html";
    });
}