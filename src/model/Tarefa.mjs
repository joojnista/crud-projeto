export class Tarefa {
  constructor(descricao, concluida = false) {
    this.id = this.gerarId();
    this.descricao = descricao;
    this.concluida = concluida;
  }

  gerarId() {
    return Date.now().toString();
  }
}
