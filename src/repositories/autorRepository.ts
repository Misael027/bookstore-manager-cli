import { pool } from "../database/connection";
import { Autor } from "../models/autor";

export class AutorRepository {
  async criar(autor: Autor): Promise<Autor> {
    const query = `
      INSERT INTO autores (nome, nacionalidade, data_nascimento)
      VALUES ($1, $2, $3)
      RETURNING *;
    `;
    const valores = [autor.nome, autor.nacionalidade ?? null, autor.data_nascimento ?? null];
    const resultado = await pool.query(query, valores);
    return resultado.rows[0];
  }

  async listarTodos(): Promise<Autor[]> {
    const resultado = await pool.query("SELECT * FROM autores ORDER BY id;");
    return resultado.rows;
  }

  async buscarPorId(id: number): Promise<Autor | null> {
    const resultado = await pool.query("SELECT * FROM autores WHERE id = $1;", [id]);
    return resultado.rows[0] ?? null;
  }

  async atualizar(id: number, autor: Autor): Promise<Autor | null> {
    const query = `
      UPDATE autores
      SET nome = $1, nacionalidade = $2, data_nascimento = $3
      WHERE id = $4
      RETURNING *;
    `;
    const valores = [autor.nome, autor.nacionalidade ?? null, autor.data_nascimento ?? null, id];
    const resultado = await pool.query(query, valores);
    return resultado.rows[0] ?? null;
  }

  async remover(id: number): Promise<boolean> {
    const resultado = await pool.query("DELETE FROM autores WHERE id = $1;", [id]);
    return (resultado.rowCount ?? 0) > 0;
  }
}