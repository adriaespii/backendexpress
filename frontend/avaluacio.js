const token = localStorage.getItem("token");
const usuari = JSON.parse(localStorage.getItem("usuari"));
const nomProfesor = document.getElementById("nomProfessor");
const selectAlumne = document.getElementById("selectAlumne");
const botoIxir = document.getElementById("Ixir");
const notesAlumne = document.getElementById("notesAlumne");
const selectModul = document.getElementById("selectModul");
const formNota = document.getElementById("formNota");
const inputNota = document.getElementById("nota");
const inputComentari = document.getElementById("comentari");
const missatge = document.getElementById("missatge");

nomProfesor.textContent = usuari.nom;

fetch("http://localhost:3000/api/notes/me/alumnes", {
    headers: {
        "Authorization": `Bearer ${token}`
    }
})
    .then((res) => res.json())
    .then((dades) => {
        for (let i = 0; i < dades.length; i++) {
            const alumne = dades[i];
            const option = document.createElement("option");
            option.value = alumne.id;
            option.textContent = `${alumne.nom} (${alumne.curs})`;
            selectAlumne.appendChild(option);
        }
    });

fetch("http://localhost:3000/api/moduls", {
    headers: {
        "Authorization": `Bearer ${token}`
    }
})
    .then((res) => res.json())
    .then((dades) => {
        for (let i = 0; i < dades.length; i++) {
            const modul = dades[i];
            const option = document.createElement("option");
            option.value = modul.id;
            option.textContent = `${modul.codi} - ${modul.nom} (${modul.curs})`;
            selectModul.appendChild(option);
        }
    });

selectAlumne.addEventListener("change", () => {
    const alumneId = selectAlumne.value;

    fetch(`http://localhost:3000/api/notes/alumnes/${alumneId}`, {
        headers: {
            "Authorization": `Bearer ${token}`
        }
    })
        .then((res) => res.json())
        .then((dades) => {
            carregarNotes(dades);
        });
});

function carregarNotes(dades) {
    notesAlumne.innerHTML = "";

    if (dades.length === 0) {
        const li = document.createElement("li");
        li.textContent = "Aquest alumne no té notes encara";
        notesAlumne.appendChild(li);
        return;
    }

    for (let i = 0; i < dades.length; i++) {
        const nota = dades[i];
        const li = document.createElement("li");
        li.textContent = `${nota.modulCodi} ${nota.modulNom} - ${nota.valor} ${nota.comentari}`;
        notesAlumne.appendChild(li);
    }
}

formNota.addEventListener("submit", (e) => {
    e.preventDefault();

    const alumneId = selectAlumne.value;
    const modulId = selectModul.value;
    const valor = Number(inputNota.value);
    const comentari = inputComentari.value;

    fetch(`http://localhost:3000/api/notes/alumnes/${alumneId}/moduls/${modulId}`, {
        method: "PUT",
        headers: {
            "Content-Type": "application/json",
            "Authorization": `Bearer ${token}`
        },
        body: JSON.stringify({ valor, comentari })
    })
        .then((res) => res.json())
        .then((dades) => {
            if (dades.error) {
                missatge.textContent = dades.error;
            } else {
                missatge.textContent = "Nota guardada correctament";
                inputNota.value = "";
                inputComentari.value = "";
            }
        });
});

botoIxir.addEventListener("click", () => {
    localStorage.removeItem("token");
    localStorage.removeItem("usuari");
    window.location.href = "form.html";
});