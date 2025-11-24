Tech Bridge

Projeto desenvolvido durante a Sprint de Front-End (FIAP) com integração completa à API Java do time.

Acesse o site (deploy em breve)
Acesse o repositório no GitHub (link do seu repo aqui)

API utilizada no projeto:
https://gs-java-techbridge.onrender.com

Funcionalidades

Autenticação real para Empresa e Estagiário

CRUD de Estagiários

CRUD de Empresas

CRUD de Vagas

Cadastro de interesse / candidatura

Painel do Estagiário

Painel da Empresa

Listagem de vagas com filtros

Gestão completa de perfis

Tela de Integrantes com design padrão

Suporte a tema claro/escuro

Components reutilizáveis

Integração com Tailwind usando paleta Tech Bridge

#19175d, #1b1a6a, #3230c1

Estrutura
src/
 ├── assets/
 │     ├── logo.png
 │     ├── placeholders/
 │     └── fotos-integrantes/
 ├── components/
 │     ├── Header.tsx
 │     ├── Footer.tsx
 │     ├── ThemeSwitcher.tsx
 │     └── ProtectedRoute.tsx
 ├── context/
 │     ├── authContext.tsx
 │     └── themeContext.tsx
 ├── pages/
 │     ├── Home/
 │     ├── Login/
 │     │     ├── LoginEmpresa.tsx
 │     │     └── LoginEstagiario.tsx
 │     ├── Estagiario/
 │     │     ├── Perfil.tsx
 │     │     ├── EditarPerfil.tsx
 │     │     └── Vagas.tsx
 │     ├── Empresa/
 │     │     ├── Perfil.tsx
 │     │     ├── CriarVaga.tsx
 │     │     └── MinhasVagas.tsx
 │     ├── Integrantes/
 │     │     └── Integrantes.tsx
 │     └── NotFound.tsx
 ├── services/
 │     ├── api.ts
 │     ├── empresas.ts
 │     ├── estagiarios.ts
 │     └── vagas.ts
 ├── App.tsx
 ├── main.tsx
 └── index.css

Tecnologias

React

TypeScript

Vite

TailwindCSS

React Router DOM

Context API

Fetch API

Integrantes

Daniel Nicolas Leoterio
RM: 562186
Turma: 1TDSPV
GitHub
 •
LinkedIn

Matheus Moya de Oliveira
RM: 562822
Turma: 1TDSPV
GitHub
 •
LinkedIn

Ana Carolina Pereira Fontes
RM: 562145
Turma: 1TDSPV
GitHub
 •
LinkedIn