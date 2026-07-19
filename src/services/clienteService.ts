import { ClienteRepository } from "../repositories/clienteRepository";
import { Cliente } from "../models/cliente";

export class ClienteService {
  private repository = new ClienteRepository();

  async cadastrarCliente(cliente: Cliente): Promise<Cliente> {
    if (!cliente.nome || cliente.nome.trim() === "") {
      throw new Error("O nome do cliente é obrigatório.");
    }
    if (!this.emailValido(cliente.email)) {
      throw new Error("Informe um e-mail válido.");
    }

    const existente = await this.repository.buscarPorEmail(cliente.email);
    if (existente) {
      throw new Error("Já existe um cliente cadastrado com este e-mail.");
    }

    return this.repository.criar(cliente);
  }

  async listarClientes(): Promise<Cliente[]> {
    return this.repository.listarTodos();
  }

  async consultarCliente(id: number): Promise<Cliente> {
    const cliente = await this.repository.buscarPorId(id);
    if (!cliente) {
      throw new Error("Cliente não encontrado.");
    }
    return cliente;
  }

  async atualizarCliente(id: number, cliente: Cliente): Promise<Cliente> {
    await this.consultarCliente(id);

    if (!cliente.nome || cliente.nome.trim() === "") {
      throw new Error("O nome do cliente é obrigatório.");
    }
    if (!this.emailValido(cliente.email)) {
      throw new Error("Informe um e-mail válido.");
    }

    const existente = await this.repository.buscarPorEmail(cliente.email);
    if (existente && existente.id !== id) {
      throw new Error("Já existe outro cliente cadastrado com este e-mail.");
    }

    const atualizado = await this.repository.atualizar(id, cliente);
    if (!atualizado) {
      throw new Error("Não foi possível atualizar o cliente.");
    }
    return atualizado;
  }

  async removerCliente(id: number): Promise<void> {
    await this.consultarCliente(id);
    await this.repository.remover(id);
  }

  private emailValido(email: string): boolean {
    const regex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return regex.test(email);
  }
}