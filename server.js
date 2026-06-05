const express = require('express');
const path = require('path');
require('dotenv').config();

const app = express();
app.use(express.json({ limit: '25mb' }));
app.use(express.static(path.join(__dirname, 'public')));

app.post('/api/corrigir', async (req, res) => {
  const { theme, essay, photoBase64, photoMime, photoNote, mode } = req.body;

  const systemPrompt = `Você é um corretor especialista de redação do ENEM. ${mode === 'photo' ? 'A imagem contém uma redação manuscrita ou digitada — leia o texto completo e avalie.' : ''} Avalie nas 5 competências do ENEM, de 0 a 200 (apenas múltiplos de 40: 0,40,80,120,160,200). Retorne APENAS JSON válido sem markdown:
{"competencias":[{"nome":"Competência I","desc":"Domínio da norma culta da língua portuguesa","nota":160,"nivel":"alta","feedback":"..."},{"nome":"Competência II","desc":"Compreensão do tema e repertório sociocultural","nota":120,"nivel":"media","feedback":"..."},{"nome":"Competência III","desc":"Seleção e organização das informações","nota":160,"nivel":"alta","feedback":"..."},{"nome":"Competência IV","desc":"Coesão e coerência textual","nota":120,"nivel":"media","feedback":"..."},{"nome":"Competência V","desc":"Proposta de intervenção social","nota":80,"nivel":"baixa","feedback":"..."}]}
Nível: "alta"=160-200, "media"=80-120, "baixa"=0-40. Feedback 2-3 frases específicas e construtivas. Seja rigoroso como um corretor real do ENEM.`;

  let userContent;
  if (mode === 'photo') {
    userContent = [
      { type: 'image', source: { type: 'base64', media_type: photoMime, data: photoBase64 } },
      { type: 'text', text: `Tema: ${theme || 'não informado'}${photoNote ? '\nObservação: ' + photoNote : ''}\n\nLeia toda a redação da imagem e corrija nas 5 competências do ENEM.` }
    ];
  } else {
    userContent = `Tema: ${theme || 'não informado'}\n\nRedação:\n${essay}`;
  }

  try {
    const response = await fetch('https://api.anthropic.com/v1/messages', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'x-api-key': process.env.ANTHROPIC_API_KEY,
        'anthropic-version': '2023-06-01'
      },
      body: JSON.stringify({
        model: 'claude-sonnet-4-20250514',
        max_tokens: 1200,
        system: systemPrompt,
        messages: [{ role: 'user', content: userContent }]
      })
    });

    const data = await response.json();
    if (data.error) return res.status(500).json({ error: data.error.message });

    const text = data.content.map(i => i.text || '').join('');
    const clean = text.replace(/```json|```/g, '').trim();
    const parsed = JSON.parse(clean);
    res.json(parsed);
  } catch (err) {
    res.status(500).json({ error: 'Erro ao processar. Tente novamente.' });
  }
});

const PORT = process.env.PORT || 3000;
app.listen(PORT, () => console.log(`Servidor rodando em http://localhost:${PORT}`));
