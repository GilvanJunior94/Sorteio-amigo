//O principal objetivo deste desafio é fortalecer suas habilidades em lógica de programação. Aqui você deverá desenvolver a lógica para resolver o problema.
const listaAmigos = [];
const ulLista = document.getElementById("listaAmigos");
const ulResultado = document.getElementById("resultado");
const input = document.getElementById("amigo");

function adicionarAmigo() {
  const nome = input.value.trim();

  if (!nome) {
    alert("Digite um nome válido.");
    return;
  }

  if (listaAmigos.includes(nome)) {
    alert("Esse nome já foi adicionado.");
    input.value = "";
    return;
  }

  listaAmigos.push(nome);
  atualizarLista();
  input.value = "";
  input.focus();
}

function atualizarLista() {
  ulLista.innerHTML = "";
  listaAmigos.forEach((nome) => {
    const li = document.createElement("li");
    li.textContent = nome;
    ulLista.appendChild(li);
  });
}

function embaralhar(lista) {
  for (let i = lista.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [lista[i], lista[j]] = [lista[j], lista[i]];
  }
  return lista;
}

function sortearAmigo() {
  if (listaAmigos.length < 2) {
    alert("Adicione pelo menos 2 amigos para sortear.");
    return;
  }

  let sorteioValido = false;
  let listaSorteada = [];

  while (!sorteioValido) {
    listaSorteada = embaralhar([...listaAmigos]);
    sorteioValido = listaAmigos.every(
      (nome, index) => nome !== listaSorteada[index]
    );
  }

  ulResultado.innerHTML = "";
  for (let i = 0; i < listaAmigos.length; i++) {
    const li = document.createElement("li");
    li.textContent = `${listaAmigos[i]} → ${listaSorteada[i]}`;
    ulResultado.appendChild(li);
  }
}
