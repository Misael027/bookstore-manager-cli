import { EmprestimoRepository } from "../repositories/emprestimoRepository";
import { LivroRepository } from "../repositories/livrorepository";
import { ClienteRepository } from "../repositories/clienteRepository";
import { Emprestimo } from "../models/emprestimo";

export class EmprestimoService {
  private repository = new EmprestimoRepository();
  private livroRepository = new LivroRepository();
  private clienteRepository = new ClienteRepository();

  async registrarEmprestimo(livro_id: number, cliente_id: number): Promise<Emprestimo> {
    if (!livro_id || isNaN(livro_id)) {
      throw new Error("Informe um ID de livro válido.");
    }
    if (!cliente_id || isNaN(cliente_id)) {
      throw new Error("Informe um ID de cliente válido.");
    }

    const livro = await this.livroRepository.buscarPorId(livro_id);
    if (!livro) {
      throw new Error("Livro inexistente.");
    }

    const cliente = await this.clienteRepository.buscarPorId(cliente_id);
    if (!cliente) {
      throw new Error("Cliente inexistente.");
    }

    if ((livro.quantidade_disponivel ?? 0) < 1) {
      throw new Error("Não há exemplares disponíveis deste livro no momento.");
    }

    const emprestimo = await this.repository.criar({ livro_id, cliente_id });
    await this.livroRepository.atualizarQuantidadeDisponivel(livro_id, -1);

    return emprestimo;
  }

  async listarEmprestimos(): Promise<any[]> {
    return this.repository.listarTodos();
  }

  async devolverLivro(id: number): Promise<Emprestimo> {
    const emprestimo = await this.repository.buscarPorId(id);
    if (!emprestimo) {
      throw new Error("Empréstimo inexistente.");
    }
    if (emprestimo.devolvido) {
      throw new Error("Este empréstimo já foi devolvido anteriormente.");
    }

    const atualizado = await this.repository.registrarDevolucao(id);
    await this.livroRepository.atualizarQuantidadeDisponivel(emprestimo.livro_id, 1);

    return atualizado!;
  }
}