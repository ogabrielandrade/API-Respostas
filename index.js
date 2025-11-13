// API de Cadastro de Usuários - implementada com Express
// Endpoints:
// GET  /status       -> retorna { status: 'API funcionando', hora: <ISO> }
// POST /usuarios     -> valida nome e email; retorna 400 se inválido
// GET  /forcar-erro  -> lança erro proposital e retorna 500 com JSON

const express = require('express');
const bodyParser = require('body-parser');

const app = express();
const PORT = process.env.PORT || 3000;

// Usar body-parser para JSON
app.use(bodyParser.json());

// Forçar que todas as respostas sejam JSON e com header adequado
app.use((req, res, next) => {
  res.setHeader('Content-Type', 'application/json; charset=utf-8');
  next();
});

// Endpoint 1: Status da API
app.get('/status', (req, res) => {
  return res.status(200).json({
    status: 'API funcionando',
    hora: new Date().toISOString()
  });
});

// Endpoint 2: Cadastro de usuários com validação simples
app.post('/usuarios', (req, res) => {
  try {
    const body = req.body;

    // Verificar JSON válido
    if (!body || typeof body !== 'object') {
      return res.status(400).json({ erro: 'Dados inválidos ou incompletos.' });
    }

    const { nome, email } = body;

    // Verificar campos obrigatórios (presença e não vazios)
    if (!nome || typeof nome !== 'string' || nome.trim() === '' ||
        !email || typeof email !== 'string' || email.trim() === '') {
      return res.status(400).json({ erro: 'Dados inválidos ou incompletos.' });
    }

    // Aqui normalmente salvaríamos no banco; por enquanto apenas responder sucesso
    return res.status(201).json({ mensagem: 'Usuário criado (simulado).', usuario: { nome: nome.trim(), email: email.trim() } });
  } catch (err) {
    // Capturar JSON inválido ou outros erros de parsing
    return res.status(400).json({ erro: 'Dados inválidos ou incompletos.' });
  }
});

// Endpoint 3: Forçar erro interno
app.get('/forcar-erro', (req, res, next) => {
  // Simular erro proposital
  try {
    // Acessar propriedade de undefined para lançar um TypeError
    const x = undefinedVariable.someProp;
    return res.json({ ok: true });
  } catch (err) {
    // Encaminhar para o middleware de erro
    return next(err);
  }
});

// Middleware de tratamento de erros - sempre retorna JSON
app.use((err, req, res, next) => {
  console.error('Erro interno capturado:', err && err.stack ? err.stack : err);
  return res.status(500).json({ erro: 'Erro interno no servidor' });
});

// Iniciar servidor
app.listen(PORT, () => {
  console.log(JSON.stringify({ mensagem: 'API rodando', porta: PORT }));
});
