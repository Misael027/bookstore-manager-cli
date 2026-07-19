import { pool } from "../database/connection";
import { Livro } from "../models/livro";

export class LivroRepository {
  async criar(livro: Livro): Promise<Livro> {
    const query = `
      INSERT INTO livros (titulo, autor_id, genero, ano_publicacao, quantidade_total, quantidade_disponivel)
      VALUES ($1, $2, $3, $4, $5, $5)
      RETURNING *;
    `;
    const valores = [
      livro.titulo,
      livro.autor_id,
      livro.genero ?? null,
      livro.ano_publicacao ?? null,
      livro.quantidade_total,
    ];
    const resultado = await pool.query(query, valores);
    return resultado.rows[0];
  }

  async listarTodos(): Promise<any[]> {
    const query = `
      SELECT l.id, l.titulo, l.genero, l.ano_publicacao, l.quantidade_total,
             l.quantidade_disponivel, a.nome AS autor
      FROM livros l
      INNER JOIN autores a ON a.id = l.autor_id
      ORDER BY l.id;
    `;
    const resultado = await pool.query(query);
    return resultado.rows;
  }

  async buscarPorId(id: number): Promise<Livro | null> {
    const resultado = await pool.query("SELECT * FROM livros WHERE id = $1;", [id]);
    return resultado.rows[0] ?? null;
  }

  async atualizar(id: number, livro: Livro): Promise<Livro | null> {
    const query = `
      UPDATE livros
      SET titulo = $1, autor_id = $2, genero = $3, ano_publicacao = $4, quantidade_total = $5
      WHERE id = $6
      RETURNING *;
    `;
    const valores = [
      livro.titulo,
      livro.autor_id,
      livro.genero ?? null,
      livro.ano_publicacao ?? null,
      livro.quantidade_total,
      id,
    ];
    const resultado = await pool.query(query, valores);
    return resultado.rows[0] ?? null;
  }

  async remover(id: number): Promise<boolean> {
    const resultado = await pool.query("DELETE FROM livros WHERE id = $1;", [id]);
    return (resultado.rowCount ?? 0) > 0;
  }

  async atualizarQuantidadeDisponivel(id: number, delta: number): Promise<void> {
    await pool.query(
      "UPDATE livros SET quantidade_disponivel = quantidade_disponivel + $1 WHERE id = $2;",
      [delta, id]
    );
  }
}