import { pool } from "../database/connection";
import { Emprestimo } from "../models/emprestimo";

export class EmprestimoRepository {
  async criar(emprestimo: Emprestimo): Promise<Emprestimo> {
    const query = `
      INSERT INTO emprestimos (livro_id, cliente_id)
      VALUES ($1, $2)
      RETURNING *;
    `;
    const resultado = await pool.query(query, [emprestimo.livro_id, emprestimo.cliente_id]);
    return resultado.rows[0];
  }

  async listarTodos(): Promise<any[]> {
    const query = `
      SELECT e.id, e.data_emprestimo, e.data_devolucao, e.devolvido,
             l.titulo AS livro, c.nome AS cliente
      FROM emprestimos e
      INNER JOIN livros l ON l.id = e.livro_id
      INNER JOIN clientes c ON c.id = e.cliente_id
      ORDER BY e.id;
    `;
    const resultado = await pool.query(query);
    return resultado.rows;
  }

  async buscarPorId(id: number): Promise<Emprestimo | null> {
    const resultado = await pool.query("SELECT * FROM emprestimos WHERE id = $1;", [id]);
    return resultado.rows[0] ?? null;
  }

  async registrarDevolucao(id: number): Promise<Emprestimo | null> {
    const query = `
      UPDATE emprestimos
      SET devolvido = true, data_devolucao = NOW()
      WHERE id = $1
      RETURNING *;
    `;
    const resultado = await pool.query(query, [id]);
    return resultado.rows[0] ?? null;
  }
}