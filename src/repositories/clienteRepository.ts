import { pool } from "../database/connection";
import { Cliente } from "../models/cliente";

export class ClienteRepository {
  async criar(cliente: Cliente): Promise<Cliente> {
    const query = `
      INSERT INTO clientes (nome, email, telefone)
      VALUES ($1, $2, $3)
      RETURNING *;
    `;
    const valores = [cliente.nome, cliente.email, cliente.telefone ?? null];
    const resultado = await pool.query(query, valores);
    return resultado.rows[0];
  }

  async listarTodos(): Promise<Cliente[]> {
    const resultado = await pool.query("SELECT * FROM clientes ORDER BY id;");
    return resultado.rows;
  }

  async buscarPorId(id: number): Promise<Cliente | null> {
    const resultado = await pool.query("SELECT * FROM clientes WHERE id = $1;", [id]);
    return resultado.rows[0] ?? null;
  }

  async buscarPorEmail(email: string): Promise<Cliente | null> {
    const resultado = await pool.query("SELECT * FROM clientes WHERE email = $1;", [email]);
    return resultado.rows[0] ?? null;
  }

  async atualizar(id: number, cliente: Cliente): Promise<Cliente | null> {
    const query = `
      UPDATE clientes
      SET nome = $1, email = $2, telefone = $3
      WHERE id = $4
      RETURNING *;
    `;
    const valores = [cliente.nome, cliente.email, cliente.telefone ?? null, id];
    const resultado = await pool.query(query, valores);
    return resultado.rows[0] ?? null;
  }

  async remover(id: number): Promise<boolean> {
    const resultado = await pool.query("DELETE FROM clientes WHERE id = $1;", [id]);
    return (resultado.rowCount ?? 0) > 0;
  }
}