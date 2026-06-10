document.getElementById("loginForm").addEventListener("submit", function (e) {
    e.preventDefault();

    const email = document.getElementById("inputEmail").value.trim();
    const senha = document.getElementById("inputSenha").value;

    const emailCorreto = "estudantedofuturo01@gmail.com";
    const senhaCorreta = "123456789";

    if (email === emailCorreto && senha === senhaCorreta) {
        window.location.href = "html01.html";
    } else {
        alert("Email ou senha incorretos!");
    }
});
