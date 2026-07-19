import { LivroRepository } from "../repositories/livrorepository";
import { AutorRepository } from "../repositories/autorRepository";
import { Livro } from "../models/livro";

export class LivroService {
  private repository = new LivroRepository();
  private autorRepository = new AutorRepository();

  async cadastrarLivro(livro: Livro): Promise<Livro> {
    if (!livro.titulo || livro.titulo.trim() === "") {
      throw new Error("O título do livro é obrigatório.");
    }
    if (!livro.autor_id || isNaN(livro.autor_id)) {
    throw new Error("Informe um ID de autor válido (número).");
  }
    if (!livro.quantidade_total || livro.quantidade_total < 1) {
      throw new Error("A quantidade total deve ser maior que zero.");
    }

    const autor = await this.autorRepository.buscarPorId(livro.autor_id);
    if (!autor) {
      throw new Error("Autor inexistente. Cadastre o autor antes de vincular o livro.");
    }

    return this.repository.criar(livro);
  }

  async listarLivros(): Promise<any[]> {
    return this.repository.listarTodos();
  }

  async consultarLivro(id: number): Promise<Livro> {
    const livro = await this.repository.buscarPorId(id);
    if (!livro) {
      throw new Error("Livro não encontrado.");
    }
    return livro;
  }

  async atualizarLivro(id: number, livro: Livro): Promise<Livro> {
    await this.consultarLivro(id);

    if (!livro.titulo || livro.titulo.trim() === "") {
      throw new Error("O título do livro é obrigatório.");
    }

    const autor = await this.autorRepository.buscarPorId(livro.autor_id);
    if (!autor) {
      throw new Error("Autor inexistente.");
    }

    const atualizado = await this.repository.atualizar(id, livro);
    if (!atualizado) {
      throw new Error("Não foi possível atualizar o livro.");
    }
    return atualizado;
  }

  async removerLivro(id: number): Promise<void> {
    await this.consultarLivro(id);
    await this.repository.remover(id);
  }
}