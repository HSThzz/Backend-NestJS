<h1 align="center">🎬 Backend NestJS - Sistema de Filmes</h1>

<p align="center">
  <i>API de gerenciamento de filmes desenvolvida com o framework NestJS.</i>
</p>

<p align="center">
  <img src="https://img.shields.io/badge/NestJS-v10-red?style=flat&logo=nestjs" alt="NestJS" />
  <img src="https://img.shields.io/badge/TypeScript-5.x-blue?style=flat&logo=typescript" alt="TypeScript" />
  <img src="https://img.shields.io/badge/Node.js-20.x-green?style=flat&logo=node.js" alt="Node.js" />
  <img src="https://img.shields.io/badge/Status-Em desenvolvimento-yellow" alt="Status" />
</p>

---

## 🧩 Sobre o projeto

Este projeto é uma **API de gerenciamento de filmes**, desenvolvida em **NestJS**, com foco em **boas práticas de arquitetura**, **validação de dados** e **organização modular**. a qual usa como banco de dados uma api externa chamada TheMovieDatabase

A aplicação permite:
- 📋 Listar todos os filmes recem lançados
- 📋 Listar os filmes mais populares    
- 🔎 Buscar filmes por ID ou nome  

---

## 🏗️ Tecnologias utilizadas

- **NestJS** — Framework backend Node.js modular e escalável  
- **TypeScript** — Tipagem estática para maior segurança  
- **Class Validator / Transformer** — Validação e transformação de dados (DTOs)  
- **TypeORM** *(Postgres)* — Integração com banco relacional  
- **Jest** — Testes unitários  

---

## 📂 Estrutura do projeto

```bash
Backend-NestJS/
├── src/
│   ├── filmes/
│   │   ├── dto/
│   │   │   ├── create-filme.dto.ts
│   │   ├── entities/
│   │   │   └── filme.entity.ts
│   │   ├── filmes.controller.ts
│   │   ├── filmes.service.ts
│   │   └── filmes.module.ts
│   ├── app.module.ts
│   └── main.ts
├── test/
├── package.json
```
## ⚙️ Como executar o projeto
1️⃣ Clonar o repositório
git clone https://github.com/HSThzz/Backend-NestJS.git
cd Backend-NestJS

2️⃣ Instalar as dependências
npm install

3️⃣ Rodar o servidor
npm run start:dev


O servidor iniciará em:
👉 http://localhost:3000

## 📡 Endpoints principais
Método	Rota	Descrição
GET	/filmes	Lista todos os filmes cadastrados
GET	/filmes/:id	Busca um filme específico pelo ID

## 🧠 Exemplo de uso
➕ Buscar filmes existentes

Requisição:

GET /filmes

Resposta:

{
  "id": 1,
  "titulo": "Interestelar",
  "diretor": "Christopher Nolan",
  "anoLancamento": 2014,
  "genero": "Ficção Científica"
}

## 🧾 Scripts úteis
Comando	Descrição
npm run start:dev	Inicia o servidor de desenvolvimento
npm run build	Compila o projeto TypeScript
npm run test	Executa os testes unitários com Jest
npm run lint	Verifica o código com ESLint
🧪 Testes

Os testes cobrem:

Lógica de criação e atualização de filmes

Validação de DTOs

Testes de rotas dos controllers

Para executar:

npm run test

## 🧾 Licença

Este projeto é livre para uso em estudos e portfólio.
Sinta-se à vontade para clonar, modificar e experimentar com o código.

## ✉️ Contato

👤 Autor: Thiago Esmerio
💼 LinkedIn

🐙 GitHub

📧 thiagoesmerio.dev@gmail.com
├── tsconfig.json
└── README.md
