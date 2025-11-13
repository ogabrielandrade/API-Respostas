# Cadastro de Usuários - API simples

Projeto mínimo em Node.js + Express com três endpoints exigidos:

- GET  /status -> retorna status 200 e JSON com status e hora (ISO)
- POST /usuarios -> valida nome e email; retorna 400 se dados inválidos
- GET  /forcar-erro -> simula erro interno e retorna 500 com JSON

Como usar

1. Instale dependências:

   npm install

2. Inicie o servidor:

   npm start

3. Em outro terminal, rode os testes simples:

   npm test

Observações sobre GitHub

Crie um repositório privado no GitHub e faça push deste projeto. Se você quiser garantir que apenas você possa colaborar, não adicione outros colaboradores no repositório e mantenha-o como privado.

Estrutura de arquivos

- index.js    -> implementação da API
- package.json
- test.js     -> script simples para validar os 3 endpoints
- README.md
- .gitignore
