// Teste simples para a API - faz 3 chamadas e verifica códigos e corpos
const http = require('http');

function request(options, body) {
  return new Promise((resolve, reject) => {
    const req = http.request(options, (res) => {
      let data = '';
      res.on('data', (chunk) => data += chunk);
      res.on('end', () => {
        let parsed = null;
        try { parsed = JSON.parse(data); } catch (e) { parsed = data; }
        resolve({ statusCode: res.statusCode, body: parsed });
      });
    });
    req.on('error', reject);
    if (body) req.write(JSON.stringify(body));
    req.end();
  });
}

async function runTests() {
  const host = 'localhost';
  const port = 3000;

  console.log('Iniciando testes...');

  // Teste /status
  const status = await request({ hostname: host, port, path: '/status', method: 'GET', headers: { 'Accept': 'application/json' } });
  console.log('/status ->', status.statusCode, JSON.stringify(status.body));

  // Teste /usuarios com dados inválidos (campo faltando)
  const usuariosInvalid = await request({ hostname: host, port, path: '/usuarios', method: 'POST', headers: { 'Content-Type': 'application/json' } }, { nome: 'Fulano' });
  console.log('/usuarios (inválido) ->', usuariosInvalid.statusCode, JSON.stringify(usuariosInvalid.body));

  // Teste /forcar-erro
  const forcarErro = await request({ hostname: host, port, path: '/forcar-erro', method: 'GET', headers: { 'Accept': 'application/json' } });
  console.log('/forcar-erro ->', forcarErro.statusCode, JSON.stringify(forcarErro.body));

  console.log('Testes concluídos.');
}

runTests().catch(err => {
  console.error('Erro ao rodar testes:', err);
  process.exit(1);
});
