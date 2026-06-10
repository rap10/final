document.addEventListener("DOMContentLoaded", () => {
    const btn = document.getElementById("btnVoltarPagina");

    if (btn) {
        btn.addEventListener("click", () => {
            window.location.href = "html01.html";
        });
    }
});
