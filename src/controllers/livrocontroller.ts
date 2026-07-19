import { LivroService } from "../services/livroservice";
import { pergunta } from "../utils/input";

export class LivroController {
  private service = new LivroService();

  async cadastrar(): Promise<void> {
    console.log("\n--- Cadastro de Livro ---");
    const titulo = await pergunta("Título: ");
    const autor_id = Number(await pergunta("ID do autor: "));
    const genero = await pergunta("Gênero (opcional): ");
    const anoInput = await pergunta("Ano de publicação (opcional): ");
    const quantidade_total = Number(await pergunta("Quantidade total de exemplares: "));

    try {
      const livro = await this.service.cadastrarLivro({
        titulo,
        autor_id,
        genero: genero || undefined,
        ano_publicacao: anoInput ? Number(anoInput) : undefined,
        quantidade_total,
      });
      console.log(` Livro cadastrado com sucesso! ID: ${livro.id}`);
    } catch (erro) {
      console.log(` Erro: ${(erro as Error).message}`);
    }
  }

  async listar(): Promise<void> {
    console.log("\n--- Lista de Livros ---");
    const livros = await this.service.listarLivros();
    if (livros.length === 0) {
      console.log("Nenhum livro cadastrado.");
      return;
    }
    livros.forEach((l) =>
      console.log(
        `ID: ${l.id} | Título: ${l.titulo} | Autor: ${l.autor} | Disponíveis: ${l.quantidade_disponivel}/${l.quantidade_total}`
      )
    );
  }

  async consultar(): Promise<void> {
    const id = Number(await pergunta("ID do livro: "));
    try {
      const livro = await this.service.consultarLivro(id);
      console.log(livro);
    } catch (erro) {
      console.log(` Erro: ${(erro as Error).message}`);
    }
  }

  async atualizar(): Promise<void> {
    const id = Number(await pergunta("ID do livro a atualizar: "));
    const titulo = await pergunta("Novo título: ");
    const autor_id = Number(await pergunta("Novo ID do autor: "));
    const genero = await pergunta("Novo gênero (opcional): ");
    const anoInput = await pergunta("Novo ano de publicação (opcional): ");
    const quantidade_total = Number(await pergunta("Nova quantidade total: "));

    try {
      await this.service.atualizarLivro(id, {
        titulo,
        autor_id,
        genero: genero || undefined,
        ano_publicacao: anoInput ? Number(anoInput) : undefined,
        quantidade_total,
      });
      console.log(" Livro atualizado com sucesso!");
    } catch (erro) {
      console.log(` Erro: ${(erro as Error).message}`);
    }
  }

  async remover(): Promise<void> {
    const id = Number(await pergunta("ID do livro a remover: "));
    try {
      await this.service.removerLivro(id);
      console.log(" Livro removido com sucesso!");
    } catch (erro) {
      console.log(` Erro: ${(erro as Error).message}`);
    }
  }
}