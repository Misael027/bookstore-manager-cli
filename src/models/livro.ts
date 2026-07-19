export interface Livro {
  id?: number;
  titulo: string;
  autor_id: number;
  genero?: string;
  ano_publicacao?: number;
  quantidade_total: number;
  quantidade_disponivel?: number;
}