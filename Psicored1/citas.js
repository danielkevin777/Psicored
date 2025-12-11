// citas.js – Gestión de citas en PsicoRed

let citas = JSON.parse(localStorage.getItem("citas")) || [];

// Generar código único
function generarCodigo() {
  return "CITA-" + Math.random().toString(36).substr(2, 6).toUpperCase();
}

// Renderizar citas en pantalla
function mostrarCitas(lista = citas) {
  const ul = document.getElementById("listaCitas");
  ul.innerHTML = "";

  lista.forEach((cita) => {
    const li = document.createElement("li");
    li.classList.add("item");

    li.innerHTML = `
      <strong>${cita.nombre}</strong> — ${cita.fecha} ${cita.hora}<br>
      Motivo: ${cita.motivo}<br>
      <span class="codigo">Código: ${cita.codigo}</span>
      <button class="btn small eliminar" data-id="${cita.codigo}">Eliminar</button>
    `;

    ul.appendChild(li);
  });
}

// Guardar en localStorage
function guardarLocal() {
  localStorage.setItem("citas", JSON.stringify(citas));
}

// Registrar cita
const form = document.getElementById("formCita");
form.addEventListener("submit", (e) => {
  e.preventDefault();

  const nueva = {
    nombre: document.getElementById("nombre").value,
    fecha: document.getElementById("fecha").value,
    hora: document.getElementById("hora").value,
    motivo: document.getElementById("motivo").value,
    codigo: generarCodigo(),
  };

  citas.push(nueva);
  guardarLocal();
  mostrarCitas();

  form.reset();
  alert("Cita registrada con éxito ✔");
});

// Buscar cita por nombre o código
const buscador = document.getElementById("buscar");
buscador.addEventListener("input", () => {
  const txt = buscador.value.toLowerCase();

  const filtradas = citas.filter(
    (c) => c.nombre.toLowerCase().includes(txt) || c.codigo.toLowerCase().includes(txt)
  );

  mostrarCitas(filtradas);
});

// Eliminar cita
const lista = document.getElementById("listaCitas");
lista.addEventListener("click", (e) => {
  if (e.target.classList.contains("eliminar")) {
    const id = e.target.dataset.id;

    citas = citas.filter((c) => c.codigo !== id);
    guardarLocal();
    mostrarCitas();
    alert("Cita eliminada ✔");
  }
});

// Mostrar inicial
mostrarCitas();