const llistaNotes = document.getElementById("notes")
const token = localStorage.getItem("token");
const usuari = JSON.parse(localStorage.getItem("usuari"));
const botoIxir = document.getElementById("Ixir")

fetch("http://localhost:3000/api/notes/me",
    {
        headers: {
            "Authorization":
                `Bearer ${token}`
        }
    })
    .then((res) => res.json())
    .then((dades) => {
        carregarNotes(dades)
    })

function carregarNotes(dades) {
    for (let i = 0; i < dades.length; i++) {
        const nota = dades[i];
        const li = document.createElement('li');
        li.textContent = `${nota.modulNom} - ${nota.valor} - ${nota.comentari} `;
        llistaNotes.appendChild(li)
    }
}
botoIxir.addEventListener("click", () => {
    localStorage.removeItem("token");
    localStorage.removeItem("usuari");
    window.location.href = "form.html";
})
