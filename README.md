# AI Resume Analyzer: análise de compatibilidade entre currículo e vaga

Aplicação web em que o **candidato** envia o currículo em PDF, descreve a vaga desejada e recebe uma análise feita por IA: **nota de compatibilidade** (0 a 100), resumo, habilidades encontradas e ausentes, pontos fortes e recomendações.

## Funcionalidades

| Funcionalidade | Como foi implementada |
|---|---|
| Envio do currículo | Seleção ou arrastar e soltar de um PDF de até 5 MB, validado no frontend e no backend |
| Descrição da vaga | Cargo, empresa, descrição, habilidades, responsabilidades, requisitos, local, tipo de contrato e nível |
| Extração do texto | PyMuPDF extrai o texto, e a aplicação não armazena o arquivo |
| Análise por IA | API da OpenAI (Responses) com saída estruturada, validada por um modelo Pydantic |
| Resultado | Nota em formato de anel, resumo, listas de habilidades, pontos fortes e recomendações |
| Tratamento de erros | Mensagens legíveis para arquivo inválido, PDF sem texto, falha da IA e servidor fora do ar |

Obrigatórios para analisar: currículo, cargo e descrição da vaga. Os demais campos são opcionais.

## Stack

FastAPI · Pydantic · PyMuPDF · API da OpenAI · React · TypeScript · Vite · pytest.

O modelo padrão é o `gpt-6.1-terra` e pode ser trocado pela variável `OPENAI_MODEL`.

## Como funciona

```
React (localhost:5173) ── POST /analyze (multipart) ──> FastAPI (127.0.0.1:8000)
                                                          ├─ PyMuPDF: extrai o texto
                                                          └─ OpenAI: devolve a análise
```

| Resposta | Quando acontece |
|---|---|
| 200 | Análise concluída (`filename` e `analysis`) |
| 400 | Arquivo que não é PDF, PDF inválido ou sem texto |
| 413 | Arquivo maior que 5 MB |
| 422 | Campo obrigatório ausente |
| 502 | Chave não configurada ou falha no serviço de IA |

A documentação interativa da API fica em http://127.0.0.1:8000/docs.

## Segurança e privacidade

- A chave da OpenAI fica **somente no backend**, em um `.env` ignorado pelo Git.
- As instruções do sistema são enviadas separadas do currículo e da vaga, e o modelo é orientado a ignorar comandos escritos neles. Isso reduz o risco de *prompt injection*, mas não o elimina.
- CORS restrito ao frontend local (`localhost:5173` e `127.0.0.1:5173`).
- A aplicação não usa banco de dados, mas **o texto do currículo e os dados da vaga são enviados à OpenAI**.
- Não há autenticação nem limite de requisições: não publique a API na internet sem adicioná-los.

## Como executar

**Pré-requisitos:** Python 3.10+, Node.js 20.19+ ou 22.12+ e uma chave da API da OpenAI com créditos.

1. **Clonar o repositório:** `git clone https://github.com/MuriloMartinsFerreira/ai-resume-analyzer.git` e entrar na pasta.
2. **Criar o ambiente virtual:** `python -m venv .venv`, ativando com `.venv\Scripts\activate` (Windows) ou `source .venv/bin/activate` (Linux e macOS).
3. **Instalar as dependências:** `pip install -r requirements.txt`.
4. **Configurar:** copiar `.env.example` para `.env` e preencher `OPENAI_API_KEY`.
5. **Subir o backend:** `uvicorn app.main:app --reload`.
6. **Subir o frontend**, em outro terminal: `cd frontend`, `npm ci` e `npm run dev`.
7. **Abrir** http://localhost:5173.

Para usar outro endereço de API, defina `VITE_API_URL` em `frontend/.env`.

## Testes

```bash
python -m pytest
```

Cobrem a extração do PDF, o serviço de IA e as validações do endpoint. A IA é simulada, então não consomem créditos.

## Roteiro de verificação

1. Envie um currículo em PDF, preencha cargo e descrição e clique em **Analyze resume**: a análise aparece abaixo do formulário.
2. Deixe a empresa em branco: a análise funciona normalmente.
3. Escolha um arquivo que não seja PDF ou maior que 5 MB: ele é recusado.
4. Pare o backend e tente analisar: a tela avisa que não conseguiu falar com o servidor.

## Estrutura do repositório

```
app/main.py        endpoints e validações
app/schemas/       modelos Pydantic da vaga e da análise
app/services/      extração do PDF e chamada à IA
frontend/src/      componentes, serviço HTTP e tipos
tests/             testes com pytest
requirements.txt   dependências do backend
.env.example       variáveis de ambiente
```

## Limitações conhecidas e roadmap

A interface está em inglês. Priorizadas por valor para o produto:

1. OCR para currículos digitalizados (hoje o PDF precisa ter texto selecionável).
2. Histórico de análises e comparação entre vagas.
3. Autenticação e limite de requisições, necessários antes de um deploy público.
4. CI com testes e lint, além de testes do frontend.
5. A nota é uma estimativa gerada por IA e pode variar entre execuções; não substitui a avaliação de um recrutador.
