import { EmprestimoService } from "../services/emprestimoService";
import { pergunta } from "../utils/input";

export class EmprestimoController {
  private service = new EmprestimoService();

  async registrar(): Promise<void> {
    console.log("\n--- Registrar Empréstimo ---");
    const livro_id = Number(await pergunta("ID do livro: "));
    const cliente_id = Number(await pergunta("ID do cliente: "));

    try {
      const emprestimo = await this.service.registrarEmprestimo(livro_id, cliente_id);
      console.log(` Empréstimo registrado com sucesso! ID: ${emprestimo.id}`);
    } catch (erro) {
      console.log(` Erro: ${(erro as Error).message}`);
    }
  }

  async listar(): Promise<void> {
    console.log("\n--- Lista de Empréstimos ---");
    const emprestimos = await this.service.listarEmprestimos();
    if (emprestimos.length === 0) {
      console.log("Nenhum empréstimo registrado.");
      return;
    }
    emprestimos.forEach((e) =>
      console.log(
        `ID: ${e.id} | Livro: ${e.livro} | Cliente: ${e.cliente} | Emprestado em: ${e.data_emprestimo} | Devolvido: ${e.devolvido ? "Sim" : "Não"}`
      )
    );
  }

  async devolver(): Promise<void> {
    const id = Number(await pergunta("ID do empréstimo a devolver: "));
    try {
      await this.service.devolverLivro(id);
      console.log(" Devolução registrada com sucesso!");
    } catch (erro) {
      console.log(` Erro: ${(erro as Error).message}`);
    }
  }
}