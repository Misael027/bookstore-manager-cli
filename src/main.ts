import { testarConexao } from "./database/connection";
import { menuEmprestimos } from "./menus/emprestimoMenu";

async function main(): Promise<void> {
  await testarConexao();
  await menuEmprestimos();
}

main();
