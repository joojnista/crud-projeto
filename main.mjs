import { TarefaController } from "./src/controller/TarefaController.mjs";

const form = document.getElementById("form-tarefa");
const input = document.getElementById("descricao");
const lista = document.getElementById("lista-tarefas");

function renderizar() {
  lista.innerHTML = "";

  const tarefas = TarefaController.listarTarefas();

  tarefas.forEach(tarefa => {
    const li = document.createElement("li");

    li.textContent = tarefa.descricao;

    if (tarefa.concluida) {
      li.classList.add("concluida");
    }

    const btnConcluir = document.createElement("button");
    btnConcluir.textContent = "✔";

    btnConcluir.onclick = () => {
      TarefaController.alternarConclusao(tarefa.id);
      renderizar();
    };

    const btnRemover = document.createElement("button");
    btnRemover.textContent = "🗑";

    btnRemover.onclick = () => {
      TarefaController.removerTarefa(tarefa.id);
      renderizar();
    };

    li.appendChild(btnConcluir);
    li.appendChild(btnRemover);

    lista.appendChild(li);
  });
}

form.addEventListener("submit", (evento) => {
  evento.preventDefault();

  const descricao = input.value.trim();

  if (descricao) {
    TarefaController.adicionarTarefa(descricao);

    input.value = "";

    renderizar();
  }
});

renderizar();
