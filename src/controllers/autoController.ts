import { AutorService } from "../services/autoservice";
import { pergunta } from "../utils/input";

export class AutorController {
  private service = new AutorService();

  async cadastrar(): Promise<void> {
    console.log("\n--- Cadastro de Autor ---");
    const nome = await pergunta("Nome: ");
    const nacionalidade = await pergunta("Nacionalidade (opcional): ");
    const data_nascimento = await pergunta("Data de nascimento (AAAA-MM-DD, opcional): ");

    try {
      const autor = await this.service.cadastrarAutor({
        nome,
        nacionalidade: nacionalidade || undefined,
        data_nascimento: data_nascimento || undefined,
      });
      console.log(` Autor cadastrado com sucesso! ID: ${autor.id}`);
    } catch (erro) {
      console.log(` Erro: ${(erro as Error).message}`);
    }
  }

  async listar(): Promise<void> {
    console.log("\n--- Lista de Autores ---");
    const autores = await this.service.listarAutores();
    if (autores.length === 0) {
      console.log("Nenhum autor cadastrado.");
      return;
    }
    autores.forEach((a) =>
      console.log(`ID: ${a.id} | Nome: ${a.nome} | Nacionalidade: ${a.nacionalidade ?? "-"}`)
    );
  }

  async consultar(): Promise<void> {
    const id = Number(await pergunta("ID do autor: "));
    try {
      const autor = await this.service.consultarAutor(id);
      console.log(autor);
    } catch (erro) {
      console.log(` Erro: ${(erro as Error).message}`);
    }
  }

  async atualizar(): Promise<void> {
    const id = Number(await pergunta("ID do autor a atualizar: "));
    const nome = await pergunta("Novo nome: ");
    const nacionalidade = await pergunta("Nova nacionalidade (opcional): ");
    const data_nascimento = await pergunta("Nova data de nascimento (AAAA-MM-DD, opcional): ");

    try {
      await this.service.atualizarAutor(id, {
        nome,
        nacionalidade: nacionalidade || undefined,
        data_nascimento: data_nascimento || undefined,
      });
      console.log(" Autor atualizado com sucesso!");
    } catch (erro) {
      console.log(` Erro: ${(erro as Error).message}`);
    }
  }

  async remover(): Promise<void> {
    const id = Number(await pergunta("ID do autor a remover: "));
    try {
      await this.service.removerAutor(id);
      console.log(" Autor removido com sucesso!");
    } catch (erro) {
      console.log(` Erro: ${(erro as Error).message}`);
    }
  }
}