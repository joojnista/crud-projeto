import { Tarefa } from "../model/Tarefa.mjs";
import { TarefaService } from "../service/TarefaService.mjs";

export class TarefaController {

  static adicionarTarefa(descricao) {
    const tarefas = TarefaService.buscarTodas();

    const novaTarefa = new Tarefa(descricao);

    tarefas.push(novaTarefa);

    TarefaService.salvarTodas(tarefas);
  }

  static listarTarefas() {
    return TarefaService.buscarTodas();
  }

  static atualizarTarefa(id, novosDados) {
    const tarefas = TarefaService.buscarTodas();

    const tarefa = tarefas.find(t => t.id === id);

    if (tarefa) {
      Object.assign(tarefa, novosDados);

      TarefaService.salvarTodas(tarefas);
    }
  }

  static removerTarefa(id) {
    let tarefas = TarefaService.buscarTodas();

    tarefas = tarefas.filter(t => t.id !== id);

    TarefaService.salvarTodas(tarefas);
  }

  static alternarConclusao(id) {
    const tarefas = TarefaService.buscarTodas();

    const tarefa = tarefas.find(t => t.id === id);

    if (tarefa) {
      tarefa.concluida = !tarefa.concluida;

      TarefaService.salvarTodas(tarefas);
    }
  }
}
