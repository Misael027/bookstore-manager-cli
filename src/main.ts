import { testarConexao } from "./database/connection";
import { menuLivros } from "./menus/livromenu";

async function main(): Promise<void> {
  await testarConexao();
  await menuLivros();
}

main();