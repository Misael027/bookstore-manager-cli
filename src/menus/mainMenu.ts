import { pergunta } from "../utils/input";
import { menuRelatorios } from "./relatorioMenu";
import { menuAutores } from "./autormenu";
import { menuLivros } from "./livromenu";
import { menuClientes } from "./clienteMenu";
import { menuEmprestimos } from "./emprestimoMenu";

export async function menuPrincipal(): Promise<void> {
  let continuar = true;

  while (continuar) {
    console.log("\n========================================");
    console.log("   BOOKSTORE MANAGER CLI - MENU PRINCIPAL");
    console.log("========================================");
    console.log("1. Autores");
    console.log("2. Livros");
    console.log("3. Clientes");
    console.log("4. Empréstimos");
    console.log("5. Relatórios");
    console.log("0. Encerrar aplicação");

    const opcao = await pergunta("Escolha uma opção: ");

    switch (opcao) {
      case "1":
        await menuAutores();
        break;
      case "2":
        await menuLivros();
        break;
      case "3":
        await menuClientes();
        break;
      case "4":
        await menuEmprestimos();
        break;
      case "5":
        await menuRelatorios();
        break;
      case "0":
        console.log("Encerrando aplicação. Até logo!");
        continuar = false;
        break;
      default:
        console.log("Opção inválida.");
    }
  }

  process.exit(0);
}