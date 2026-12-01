const btnInicio = document.querySelector(".Inicio");
const btnSobre = document.querySelector(".Sobre");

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