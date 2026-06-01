const express = require('express');
const path = require('path');

const app = express();
const PORT = process.env.PORT || 3000;
const OPENAI_API_KEY = process.env.OPENAI_API_KEY;
const OPENAI_MODEL = process.env.OPENAI_MODEL || 'gpt-4o-mini';
const OPENAI_API_URL = process.env.OPENAI_API_URL || 'https://api.openai.com/v1/chat/completions';

app.use(express.json({ limit: '1mb' }));
app.use(express.static('.'));

app.get('/', (_req, res) => {
  res.sendFile(path.join(__dirname, 'vectoresR3.html'));
});

app.get('/api/health', (_req, res) => {
  res.json({ ok: true });
});

app.post('/api/openai/chat', async (req, res) => {
  try {
    if (!OPENAI_API_KEY) {
      return res.status(500).json({ error: 'OPENAI_API_KEY is not configured.' });
    }

    const payload = req.body || {};
    const body = {
      model: payload.model || OPENAI_MODEL,
      messages: payload.messages,
      temperature: payload.temperature,
      response_format: payload.response_format,
    };

    if (!Array.isArray(body.messages)) {
      return res.status(400).json({ error: 'messages must be an array.' });
    }

    const openaiResponse = await fetch(OPENAI_API_URL, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        Authorization: `Bearer ${OPENAI_API_KEY}`,
      },
      body: JSON.stringify(body),
    });

    const text = await openaiResponse.text();
    res.status(openaiResponse.status);
    res.setHeader('Content-Type', 'application/json; charset=utf-8');
    res.send(text);
  } catch (error) {
    console.error('OpenAI proxy error:', error);
    res.status(500).json({ error: 'Proxy request failed.' });
  }
});

app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});
