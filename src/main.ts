import { testarConexao } from "./database/connection";
import { menuAutores } from "./menus/automenu";

async function main(): Promise<void> {
  await testarConexao();
  await menuAutores();
}

main();
