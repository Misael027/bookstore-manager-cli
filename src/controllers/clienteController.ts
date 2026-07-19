import { ClienteService } from "../services/clienteService";
import { pergunta } from "../utils/input";

export class ClienteController {
  private service = new ClienteService();

  async cadastrar(): Promise<void> {
    console.log("\n--- Cadastro de Cliente ---");
    const nome = await pergunta("Nome: ");
    const email = await pergunta("E-mail: ");
    const telefone = await pergunta("Telefone (opcional): ");

    try {
      const cliente = await this.service.cadastrarCliente({
        nome,
        email,
        telefone: telefone || undefined,
      });
      console.log(` Cliente cadastrado com sucesso! ID: ${cliente.id}`);
    } catch (erro) {
      console.log(` Erro: ${(erro as Error).message}`);
    }
  }

  async listar(): Promise<void> {
    console.log("\n--- Lista de Clientes ---");
    const clientes = await this.service.listarClientes();
    if (clientes.length === 0) {
      console.log("Nenhum cliente cadastrado.");
      return;
    }
    clientes.forEach((c) =>
      console.log(`ID: ${c.id} | Nome: ${c.nome} | E-mail: ${c.email} | Telefone: ${c.telefone ?? "-"}`)
    );
  }

  async consultar(): Promise<void> {
    const id = Number(await pergunta("ID do cliente: "));
    try {
      const cliente = await this.service.consultarCliente(id);
      console.log(cliente);
    } catch (erro) {
      console.log(` Erro: ${(erro as Error).message}`);
    }
  }

  async atualizar(): Promise<void> {
    const id = Number(await pergunta("ID do cliente a atualizar: "));
    const nome = await pergunta("Novo nome: ");
    const email = await pergunta("Novo e-mail: ");
    const telefone = await pergunta("Novo telefone (opcional): ");

    try {
      await this.service.atualizarCliente(id, {
        nome,
        email,
        telefone: telefone || undefined,
      });
      console.log(" Cliente atualizado com sucesso!");
    } catch (erro) {
      console.log(` Erro: ${(erro as Error).message}`);
    }
  }

  async remover(): Promise<void> {
    const id = Number(await pergunta("ID do cliente a remover: "));
    try {
      await this.service.removerCliente(id);
      console.log(" Cliente removido com sucesso!");
    } catch (erro) {
      console.log(` Erro: ${(erro as Error).message}`);
    }
  }
}