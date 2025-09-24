// El principal objetivo de este desafío es fortalecer tus habilidades en lógica de programación. Aquí deberás desarrollar la lógica para resolver el problema.
// 🧠 Lista de amigos
let amigos = [];

// ✅ Añadir amigo a la lista
function agregarAmigo() {
  const input = document.getElementById("amigo");
  const nombre = input.value.trim();

  if (nombre === "") {
    alert("Por favor, escribe un nombre válido.");
    return;
  }

  amigos.push(nombre); // Añade al array
  input.value = ""; // Limpia el campo
  mostrarLista(); // Actualiza la lista en pantalla
}

// 🧾 Mostrar la lista en el HTML
function mostrarLista() {
  const lista = document.getElementById("listaAmigos");
  lista.innerHTML = ""; // Limpia antes de mostrar

  amigos.forEach((amigo) => {
    const li = document.createElement("li");
    li.textContent = amigo;
    lista.appendChild(li);
  });
}

// 🎲 Sortear un solo amigo secreto
function sortearAmigo() {
  if (amigos.length === 0) {
    alert("Agrega al menos un nombre para sortear.");
    return;
  }

  const indice = Math.floor(Math.random() * amigos.length);
  const elegido = amigos[indice];

  const resultado = document.getElementById("resultado");
  resultado.innerHTML = `<li>Tu amigo secreto es: <strong>${elegido}</strong></li>`;
}