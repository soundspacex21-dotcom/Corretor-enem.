# Corretor de Redação ENEM — IA

## Como rodar localmente

1. Instale as dependências:
```bash
npm install
```

2. Crie o arquivo `.env` com sua chave da API:
```bash
cp .env.example .env
# Edite o .env e coloque sua chave ANTHROPIC_API_KEY
```

3. Inicie o servidor:
```bash
node server.js
```

4. Acesse: http://localhost:3000

---

## Deploy gratuito no Railway

1. Acesse https://railway.app e faça login com GitHub
2. Clique em **New Project → Deploy from GitHub repo**
3. Suba este projeto para um repositório GitHub e conecte
4. Em **Variables**, adicione:
   - `ANTHROPIC_API_KEY` = sua chave da Anthropic
5. Railway detecta o Node.js automaticamente e publica — você recebe um link público!

## Deploy gratuito no Render

1. Acesse https://render.com
2. Novo **Web Service → conecte seu repositório**
3. Build Command: `npm install`
4. Start Command: `node server.js`
5. Adicione a variável `ANTHROPIC_API_KEY` nas configurações
6. Deploy!

---

## Onde obter a chave da API
Acesse https://console.anthropic.com → API Keys → Create Key
