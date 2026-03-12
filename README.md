# Sistema de Gestao Escolar - Centro Educacional Doce Infancia

Aplicacao full-stack local para gestao escolar com acesso dos pais a dados academicos, documentacao e financeiro.
O conteudo institucional do site esta estruturado para comunicacao escolar, relacionamento com familias e orientacoes por etapa de ensino.

## Escopo atendido

- Educacao Infantil: Maternal I e II; Jardim I e II (2 a 5 anos).
- Fundamental I: 1o ao 5o ano.
- Portal dos pais com visualizacao completa dos filhos vinculados.
- Painel admin para operacao escolar.

## Arquitetura atual

- Front-end: HTML/CSS/JS puro (`index.html`, `styles.css`, `app.js`).
- Back-end: Node.js nativo (`server.js`) com API REST.
- Persistencia: arquivo `data/db.json` no servidor.
- Autenticacao: login por e-mail/senha e sessao com token Bearer.
- Senhas: armazenadas com hash `pbkdf2` + `salt`.

## Funcionalidades

- Site institucional com pagina inicial e secoes:
  - Instituicao
  - Ensino
  - Contato
  - Login
- Conteudo publico dinamico gerenciavel no painel admin:
  - cards da pagina inicial
  - perguntas frequentes (FAQ)
  - galeria e imagens de destaque do site (home, noticias, estrutura e paginas internas) com upload, otimizacao e recorte por bloco
  - editor inline de textos na propria pagina publica (modo administrador)
  - troca de imagens direto na pagina publica durante a edicao inline
  - painel visual de imagens no editor inline (URL da internet ou arquivo do computador)
  - reordenacao visual por arrastar e soltar de cards e FAQ no editor inline
  - painel lateral estilo construtor de site (Inserir, Paginas, Temas) com blocos personalizados
- Login de pais e administrador.
- Dados escolares:
  - serie, turma, docente, frequencia, avaliacoes e observacoes.
- Documentacao:
  - listagem por aluno, status e download simulado.
- Financeiro:
  - cobrancas, resumo pago/pendente e registro de pagamento.
- Comunicados:
  - recados por publico (todos, infantil, fundamental).
- Gestao admin:
  - cadastrar aluno e vincular responsavel.
  - gerar cobranca.
  - adicionar documento.
  - publicar recado.

## Como executar

1. Entre na pasta do projeto:
   - `cd /Users/jarsson/Escola/doce-infancia-gestao`
2. Inicie o servidor:
   - `npm start`
3. Abra no navegador:
   - `http://localhost:3000`

## Credenciais iniciais

- O seed não mantém senhas fixas no repositório.
- Para definir senhas no primeiro bootstrap, configure:
  - `SEED_ADMIN_PASSWORD`
  - `SEED_PARENT_PASSWORD` (opcional para todos os responsáveis seed)
  - ou `SEED_PASSWORD_<ID_DO_USUARIO>` (ex.: `SEED_PASSWORD_U4`)
- Em ambiente não produtivo, se nenhuma variável for informada, o servidor gera senhas fortes e imprime no log de inicialização.

## Estrutura

- `server.js`: API, autenticacao, autorizacao, persistencia e arquivos estaticos.
- `data/seed.js`: base inicial da escola.
- `data/db.json`: banco de dados gerado automaticamente no primeiro start.
- `app.js`: interface e integracao com API.
- `styles.css`: identidade visual e responsividade.
- `index.html`: estrutura da aplicacao.
- `assets/images`: imagens padrao do site.
- `assets/images`: imagens enviadas pelo painel admin.

## Rotas principais da API

- `POST /api/login`
- `POST /api/logout`
- `GET /api/bootstrap`
- `GET /api/site-content`
- `PATCH /api/invoices/pay`
- `POST /api/admin/students`
- `POST /api/admin/invoices`
- `POST /api/admin/documents`
- `POST /api/admin/announcements`
- `POST /api/admin/site-content/home-cards`
- `DELETE /api/admin/site-content/home-cards/:id`
- `POST /api/admin/site-content/faqs`
- `DELETE /api/admin/site-content/faqs/:id`
- `POST /api/admin/site-content/media`
- `POST /api/admin/site-content/media/upload`
- `POST /api/admin/site-content/uploads`
- `DELETE /api/admin/site-content/media/:key`
- `POST /api/admin/site-content/texts`
- `POST /api/admin/site-content/snapshot`
- `GET /api/health`

## Observacoes de producao

Este projeto e funcional para uso local e validacao de processo. Para producao real em ambiente escolar, recomendacoes:

- banco relacional (PostgreSQL) com migracoes.
- trilha de auditoria para eventos criticos.
- upload real de documentos (S3/GCS) com permissao por perfil.
- HTTPS, rotacao de tokens, rate limit e hardening de seguranca.
- politicas LGPD (consentimento, retention e minimizacao de dados).
# SiteGestaoEscolar
# SiteGestaoEscolar
