// ========================
// MENU HAMBURGUER
// ========================
const menuToggle = document.getElementById("menuToggle");
const navMenu = document.getElementById("navMenu");

if (menuToggle && navMenu) {
    menuToggle.addEventListener("click", () => {
        navMenu.classList.toggle("open");
        menuToggle.innerHTML = navMenu.classList.contains("open") ? "&#10005;" : "&#9776;";
    });

    // Fecha o menu ao clicar em um link
    navMenu.querySelectorAll("a").forEach(link => {
        link.addEventListener("click", () => {
            navMenu.classList.remove("open");
            menuToggle.innerHTML = "&#9776;";
        });
    });
}

// ========================
// SETAS DE NAVEGAÇÃO
// ========================
const catalogo = document.getElementById("catalogo");
const btnAvancar = document.getElementById("btnAvancar");
const btnVoltar = document.getElementById("btnVoltar");

if (btnAvancar && catalogo) {
    btnAvancar.addEventListener("click", (e) => {
        e.preventDefault();
        catalogo.scrollLeft += 320;
    });
}

if (btnVoltar && catalogo) {
    btnVoltar.addEventListener("click", (e) => {
        e.preventDefault();
        catalogo.scrollLeft -= 320;
    });
}

// ========================
// SWIPE TOUCH (MOBILE)
// ========================
if (catalogo) {
    let startX = 0;
    let isDragging = false;

    catalogo.addEventListener("touchstart", (e) => {
        startX = e.touches[0].clientX;
        isDragging = true;
    }, { passive: true });

    catalogo.addEventListener("touchend", (e) => {
        if (!isDragging) return;
        const deltaX = startX - e.changedTouches[0].clientX;
        if (Math.abs(deltaX) > 50) {
            catalogo.scrollLeft += deltaX > 0 ? 300 : -300;
        }
        isDragging = false;
    }, { passive: true });
}

// ========================
// CLIQUES NOS FILMES
// ========================
const filmeLinks = {
    "ARTHUR": "https://www.youtube.com/watch?v=cT6Irdnj4VY",
    "13DIASLOGODAMORTE": "https://www.youtube.com/watch?v=OJAKJmQR8rw",
    "castelodomedo": "https://www.youtube.com/watch?v=qIN82R8MLrQ",
    "ultimocaçadordebruxas": "https://www.youtube.com/watch?v=iS_omzHx4gg",
    "OCaçadordeDemônios": "https://www.youtube.com/watch?v=s5A6iaJhzow"
};

Object.entries(filmeLinks).forEach(([id, url]) => {
    const el = document.getElementById(id);
    if (el) {
        el.style.cursor = "pointer";
        el.addEventListener("click", () => {
            window.open(url, "_blank");
        });
    }
});
