#  BookStore Manager CLI

Sistema de gerenciamento de livraria via terminal (CLI), desenvolvido como projeto avaliativo do Módulo 1 do curso de Back-End com Node.js e TypeScript.

##  Objetivo

Substituir o controle manual de uma pequena livraria por uma aplicação executada via terminal, permitindo o gerenciamento completo de autores, livros, clientes e empréstimos, com persistência de dados em um banco de dados relacional PostgreSQL.

##  Tecnologias utilizadas

- **Node.js**
- **TypeScript**
- **PostgreSQL**
- **pg** (driver de conexão com o PostgreSQL)
- **dotenv** (variáveis de ambiente)
- **ts-node-dev** (execução em ambiente de desenvolvimento)

##  Requisitos para execução

- Node.js instalado (versão 18 ou superior)
- PostgreSQL instalado e em execução
- npm (gerenciador de pacotes, já vem com o Node.js)

## ⚙️ Configuração do banco de dados

1. Crie um banco de dados no PostgreSQL chamado `bookstore_manager`.
2. Execute o script `src/database/schema.sql` nesse banco (pode ser feito pelo pgAdmin, usando a Query Tool, ou via terminal com `psql`).

O script cria as tabelas `autores`, `livros`, `clientes` e `emprestimos`, com os relacionamentos (chaves primárias e estrangeiras) devidamente configurados.

## 📦 Instalação

Clone o repositório e instale as dependências:

```bash
git clone https://github.com/Misael027/bookstore-manager-cli.git
cd bookstore-manager-cli
npm install
```

Copie o arquivo de exemplo de variáveis de ambiente e preencha com suas credenciais do PostgreSQL:

```bash
cp .env.example .env
```

Edite o `.env`:

```
DB_HOST=localhost
DB_PORT=5432
DB_USER=postgres
DB_PASSWORD=sua_senha
DB_NAME=bookstore_manager
```

##  Execução

```bash
npm run dev
```

Isso inicia a aplicação, testa a conexão com o banco de dados e abre o menu principal.

Outros scripts disponíveis:

```bash
npm run build   # compila o TypeScript para JavaScript (gera a pasta dist)
npm start       # executa a versão já compilada
```

##  Arquitetura do projeto

O projeto segue uma arquitetura organizada em camadas, separando responsabilidades:

```
Usuário (terminal)
      ↓
   Menus
      ↓
 Controllers  → interação com o usuário
      ↓
  Services    → regras de negócio e validações
      ↓
Repositories  → comunicação com o PostgreSQL
      ↓
  PostgreSQL
```

- **Controllers**: recebem entradas do terminal, chamam os Services e exibem mensagens ao usuário.
- **Services**: aplicam as regras de negócio (validações, verificações de existência, etc.) antes de acessar o banco.
- **Repositories**: responsáveis exclusivamente pelas queries SQL (INSERT, UPDATE, DELETE, SELECT).
- **Models**: interfaces TypeScript que representam as entidades do sistema.
- **Database**: configuração da conexão com o PostgreSQL e script de criação do banco.
- **Menus**: organizam a navegação entre as funcionalidades da aplicação.
- **Utils**: funções auxiliares reutilizáveis (ex: leitura de entrada do terminal).


```

##  Funcionalidades implementadas

- **Autores**: cadastrar, listar, consultar por ID, atualizar, remover.
- **Livros**: cadastrar (vinculado a um autor existente), listar, consultar, atualizar, remover.
- **Clientes**: cadastrar (com validação de e-mail único), listar, consultar, atualizar, remover.
- **Empréstimos**: registrar empréstimo (com validação de existência de livro/cliente e disponibilidade de estoque), listar, registrar devolução (com atualização automática do estoque).
- **Relatórios**:
  - Livros disponíveis
  - Livros emprestados
  - Livros cadastrados por autor
  - Quantidade de empréstimos por livro
  - Clientes com empréstimos ativos

##  Exemplos de utilização

Ao rodar `npm run dev`, o menu principal é exibido:

```
========================================
   BOOKSTORE MANAGER CLI - MENU PRINCIPAL
========================================
1. Autores
2. Livros
3. Clientes
4. Empréstimos
5. Relatórios
0. Encerrar aplicação
```

Basta digitar o número da opção desejada e seguir as instruções exibidas no terminal.

##  Tratamento de erros

A aplicação valida situações como:
- Autor/livro/cliente/empréstimo inexistente
- Livro sem exemplares disponíveis
- E-mail de cliente duplicado
- Devolução de um empréstimo já devolvido

Em todos os casos, o sistema exibe uma mensagem de erro clara e retorna ao menu, sem interromper a execução.

##  Integrante

- Misael

##  Trello


Acesse o meu quadro no Trello

*https://trello.com/invite/b/6a25c1e5d67dcbdc8c4d0da0/ATTI7db1c8cde7e7d39c6de29f72793683fd04594E7B/meu-quadro-do-trello