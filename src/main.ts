import { testarConexao } from "./database/connection";

async function main(): Promise<void> {
  await testarConexao();
}

main();