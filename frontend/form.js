const form = document.getElementById("form");
const inputCorreu = document.getElementById("CorreuElectronic")
const inputContrasenya = document.getElementById("Contrasenya")


form.addEventListener("submit", (enviar) => {
    enviar.preventDefault();
    const email = inputCorreu.value;
    const password = inputContrasenya.value;

    fetch("http://localhost:3000/api/auth/login", {
        method: "post",
        headers: {
            "Content-type": "application/json"
        },
        body: JSON.stringify({ email, password })
    })
        .then((resposta) => resposta.json())
        .then((dades) => {
            localStorage.setItem("token", dades.token);
            localStorage.setItem("usuari", JSON.stringify(dades.usuari));
            window.location.href = dades.redireccio;
        })
        .catch((error) => {
            console.error("Error en la petició:", error);
        });
}
)