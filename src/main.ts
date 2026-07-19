import { testarConexao } from "./database/connection";
import { menuPrincipal } from "./menus/mainMenu";

async function main(): Promise<void> {
  console.log("Iniciando BookStore Manager CLI...\n");
  await testarConexao();
  await menuPrincipal();
}

main();