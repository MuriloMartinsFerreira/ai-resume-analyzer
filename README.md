# AI Resume Analyzer

Envie um currículo em PDF e a descrição de uma vaga para receber nota de compatibilidade, habilidades encontradas e ausentes, pontos fortes e recomendações.

**Stack:** FastAPI, PyMuPDF, API da OpenAI, React, TypeScript e Vite.

## Backend

```bash
python -m venv .venv
source .venv/bin/activate   # Windows: .venv\Scripts\activate
pip install -r requirements.txt
cp .env.example .env        # preencha OPENAI_API_KEY
uvicorn app.main:app --reload
```

A documentação da API fica em http://127.0.0.1:8000/docs.

## Frontend

```bash
cd frontend
npm ci
npm run dev
```

Abra http://localhost:5173. Para usar outro endereço de API, defina `VITE_API_URL` em `frontend/.env`.

## Testes

```bash
python -m pytest
```

Os testes simulam a IA e não consomem créditos.
