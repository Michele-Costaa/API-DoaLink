# 🤝 DoaLink 

## 1. Apresentação da Ideia

Esse é o meu projeto DoaLink. A ideia surgiu a partir do desafio final do curso, que propôs desenvolver uma solução tecnológica para cenários de enchente no Brasil. Pensando nesse contexto, decidi focar no problema de organização de doações, criando um sistema capaz de conectar quem precisa de ajuda com quem pode ajudar, de forma organizada e eficiente.

---

## 2. Problema Escolhido

**Caso 2 — Organização de Doações**

Em situações de enchente, muitas pessoas se mobilizam para ajudar por meio de doações. No entanto, sem organização, ocorre um desequilíbrio na distribuição: alguns locais recebem itens em excesso, enquanto outros enfrentam falta de recursos básicos.

Esse problema se intensifica pela ausência de informações claras sobre o que realmente é necessário em cada local. Muitas vezes, doações importantes deixam de chegar onde são mais urgentes simplesmente por falta de comunicação eficiente.

Nesse contexto, torna-se importante estruturar uma forma de registrar necessidades e organizar a distribuição de doações, garantindo que os recursos cheguem de maneira mais equilibrada.

---

## 3. Solução Proposta

O DoaLink é um sistema web fullstack desenvolvido para organizar e distribuir doações em situações de enchente. A solução é composta por quatro pilares:

- **Gestão de Pontos de Coleta:** Mapeamento detalhado de abrigos e centros de distribuição, permitindo que a população saiba exatamente para onde levar seus mantimentos.

- **Inventário de Necessidades em Tempo Real:** Cada ponto de coleta pode listar os itens que realmente faltam (água, alimentos, higiene, roupas), evitando o acúmulo de itens desnecessários e a falta de itens críticos.

- **Registro Transacional de Doações:** Sistema que, ao registrar uma doação, atualiza automaticamente o saldo das necessidades do ponto de coleta, mantendo os dados de arrecadação sempre precisos.

- **Painel do Doador:** Interface intuitiva para que cidadãos e empresas visualizem onde sua ajuda terá o maior impacto imediato.

---

## 4. Estrutura do Sistema

O DoaLink foi projetado seguindo o padrão de arquitetura de três camadas, garantindo uma clara separação de responsabilidades entre a interface do usuário, a lógica de negócio e a persistência de dados.

### Frontend
- **Tecnologia:** React + Vite
- **Páginas:** Home, Pontos de Coleta, Itens, Necessidades, Doadores e Doações
- **Repositório:** [DoaLink Frontend](https://github.com/Michele-Costaa/DoaLink.git)

### Backend
- **Tecnologia:** Node.js + Express
- **Organização:**
  - `src/routes/` — Define os endpoints da API
  - `src/controllers/` — Recebe as requisições e retorna as respostas
  - `src/services/` — Contém a lógica de negócio
  - `src/models/` — Realiza as operações no banco de dados
  - `src/config/` — Configuração da conexão com o banco
  - `src/database/` — Migration para criação das tabelas

### Banco de Dados
- **Tecnologia:** PostgreSQL
- **Tabelas:** `pontos_coleta`, `itens`, `doadores`, `necessidades`, `doacoes`, `doacao_itens`

---

## 5. Como Rodar o Projeto

### Pré-requisitos
- Node.js
- PostgreSQL

### Instalação

```bash
# Clone o repositório
git clone https://github.com/seu-usuario/doalink-backend.git

# Entre na pasta
cd doalink-backend

# Instale as dependências
npm install

# Configure o arquivo .env
cp .env.example .env
# Edite o .env com suas credenciais do banco

# Crie as tabelas
npm run migrate

# Inicie o servidor
npm run dev
```

### Variáveis de Ambiente

Crie um arquivo `.env` na raiz com as seguintes variáveis:

```env
DB_USER=postgres
DB_HOST=localhost
DB_NAME=doalink
DB_PASSWORD=sua_senha
DB_PORT=5432
PORT=3000
```

---

## 6. Endpoints da API

| Método | Rota | Descrição |
|--------|------|-----------|
| GET | `/pontos-coleta` | Lista todos os pontos de coleta |
| POST | `/pontos-coleta` | Cadastra um novo ponto de coleta |
| GET | `/itens` | Lista todos os itens |
| POST | `/itens` | Cadastra um novo item |
| GET | `/doadores` | Lista todos os doadores |
| POST | `/doadores` | Cadastra um novo doador |
| POST | `/necessidades` | Registra uma necessidade |
| GET | `/necessidades/ponto/:id` | Lista necessidades de um ponto |
| POST | `/doacoes` | Registra uma doação |

---

## 7. Tecnologias Utilizadas

- **Node.js** — Ambiente de execução JavaScript
- **Express** — Framework web
- **PostgreSQL** — Banco de dados relacional
- **pg** — Driver do PostgreSQL para Node.js
- **dotenv** — Gerenciamento de variáveis de ambiente
- **cors** — Controle de acesso entre origens
- **nodemon** — Reinicialização automática em desenvolvimento
