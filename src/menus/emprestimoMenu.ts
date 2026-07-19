import { EmprestimoController } from "../controllers/emprestimoController";
import { pergunta } from "../utils/input";

const controller = new EmprestimoController();

export async function menuEmprestimos(): Promise<void> {
  let continuar = true;

  while (continuar) {
    console.log("\n========== MENU EMPRÉSTIMOS ==========");
    console.log("1. Registrar empréstimo");
    console.log("2. Listar empréstimos");
    console.log("3. Registrar devolução");
    console.log("0. Voltar ao menu principal");

    const opcao = await pergunta("Escolha uma opção: ");

    switch (opcao) {
      case "1":
        await controller.registrar();
        break;
      case "2":
        await controller.listar();
        break;
      case "3":
        await controller.devolver();
        break;
      case "0":
        continuar = false;
        break;
      default:
        console.log("Opção inválida.");
    }
  }
}