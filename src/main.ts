import { testarConexao } from "./database/connection";
import { menuClientes } from "./menus/clienteMenu";

async function main(): Promise<void> {
  await testarConexao();
  await menuClientes();
}

main();