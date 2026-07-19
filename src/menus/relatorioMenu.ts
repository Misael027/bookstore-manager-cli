import { RelatorioService } from "../services/relatorioService";
import { pergunta } from "../utils/input";

const service = new RelatorioService();

export async function menuRelatorios(): Promise<void> {
  let continuar = true;

  while (continuar) {
    console.log("\n========== MENU RELATÓRIOS ==========");
    console.log("1. Livros disponíveis");
    console.log("2. Livros emprestados");
    console.log("3. Livros cadastrados por autor");
    console.log("4. Quantidade de empréstimos por livro");
    console.log("5. Clientes com empréstimos ativos");
    console.log("0. Voltar ao menu principal");

    const opcao = await pergunta("Escolha uma opção: ");

    switch (opcao) {
      case "1": {
        const dados = await service.livrosDisponiveis();
        console.log("\n--- Livros Disponíveis ---");
        dados.forEach((d) => console.log(`${d.titulo} | Autor: ${d.autor} | Disponíveis: ${d.quantidade_disponivel}`));
        break;
      }
      case "2": {
        const dados = await service.livrosEmprestados();
        console.log("\n--- Livros Emprestados ---");
        dados.forEach((d) => console.log(`${d.titulo} | Cliente: ${d.cliente} | Desde: ${d.data_emprestimo}`));
        break;
      }
      case "3": {
        const dados = await service.livrosPorAutor();
        console.log("\n--- Livros Cadastrados por Autor ---");
        dados.forEach((d) => console.log(`${d.autor}: ${d.total_livros} livro(s)`));
        break;
      }
      case "4": {
        const dados = await service.emprestimosPorLivro();
        console.log("\n--- Empréstimos por Livro ---");
        dados.forEach((d) => console.log(`${d.titulo}: ${d.total_emprestimos} empréstimo(s)`));
        break;
      }
      case "5": {
        const dados = await service.clientesComEmprestimosAtivos();
        console.log("\n--- Clientes com Empréstimos Ativos ---");
        dados.forEach((d) => console.log(`${d.nome} (${d.email}): ${d.emprestimos_ativos} ativo(s)`));
        break;
      }
      case "0":
        continuar = false;
        break;
      default:
        console.log("Opção inválida.");
    }
  }
}