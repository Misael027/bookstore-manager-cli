import { AutorRepository } from "../repositories/autorRepository";
import { Autor } from "../models/autor";

export class AutorService {
  private repository = new AutorRepository();

  async cadastrarAutor(autor: Autor): Promise<Autor> {
    if (!autor.nome || autor.nome.trim() === "") {
      throw new Error("O nome do autor é obrigatório.");
    }
    return this.repository.criar(autor);
  }

  async listarAutores(): Promise<Autor[]> {
    return this.repository.listarTodos();
  }

  async consultarAutor(id: number): Promise<Autor> {
    const autor = await this.repository.buscarPorId(id);
    if (!autor) {
      throw new Error("Autor não encontrado.");
    }
    return autor;
  }

  async atualizarAutor(id: number, autor: Autor): Promise<Autor> {
    await this.consultarAutor(id);
    if (!autor.nome || autor.nome.trim() === "") {
      throw new Error("O nome do autor é obrigatório.");
    }
    const atualizado = await this.repository.atualizar(id, autor);
    if (!atualizado) {
      throw new Error("Não foi possível atualizar o autor.");
    }
    return atualizado;
  }

  async removerAutor(id: number): Promise<void> {
    await this.consultarAutor(id);
    await this.repository.remover(id);
  }
}