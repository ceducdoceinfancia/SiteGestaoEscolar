# Guia de Publicação do Sistema Doce Infância

Como o sistema armazena dados em arquivos locais (`data/` e `assets/images/`), **não utilize hospedagens "serverless" (como as opções gratuitas da Vercel)** pois os dados serão apagados a cada atualização. 

Para que o site funcione de forma constante e os dados nunca se percam, escolha uma das modalidades abaixo:

---

## 🚀 Opção 1: Railway (Mais Fácil e Rápido)

A Railway é uma plataforma moderna onde você pode fazer o deploy conectando seu GitHub. Custa em média $5/mês.

**Passo a Passo:**
1. Crie uma conta em [railway.app](https://railway.app/)
2. Envie o código deste site para um repositório no seu GitHub.
3. No painel do Railway, clique em **"New Project"** > **"Deploy from GitHub repo"** e selecione seu repositório.
4. Vá até as **"Settings"** (Configurações) do serviço recém-criado na Railway e adicione as **Variables** (Variáveis):
    - `NODE_ENV` = `production`
    - `TRUST_PROXY` = `true`
    - `SEED_ADMIN_PASSWORD` = `SUA_SENHA_FORTE` (Use para o primeiro login)
    - `SEED_PARENT_PASSWORD` = `SENHA_PAIS`
5. **IMPORTANTE (Volume Persistente):** Na Railway, vá na aba **"Volumes"** do seu serviço e adicione um volume (Create Volume).  
   Defina o caminho (Mount Path) para os seguintes diretórios:
    - `/app/data` (Para o banco de dados)
    - `/app/assets/images` (Para as imagens enviadas via upload)
6. Na aba **"Settings" > "Networking"**, clique em **"Generate Domain"** para obter o link público do seu site!

---

## 🚀 Opção 2: Render (PaaS Alternativa)

O Render.com é similar à Railway e tem suporte a Discos Persistentes. Requer plano pago para Discos (`Starter` $7/mês + Disco $1/mês).

**Passo a Passo:**
1. Acesse [render.com](https://render.com) e crie sua conta.
2. Adicione este projeto ao seu GitHub.
3. No Dashboard, clique em **"New"** > **"Web Service"** e conecte seu repositório.
4. Configure como **Docker** (Environment).
5. Defina as **Environment Variables** (idênticas às do Passo 4 da Railway).
6. **IMPORTANTE (Discos):** Vá na seção **"Advanced" > "Disks"** (Discos):
   - Crie um disco chamado `doce-data` e defina o Mount Path como `/app/data`
   - Crie um disco chamado `doce-images` e defina o Mount Path como `/app/assets/images`
7. Clique em **Deploy**. Quando finalizar, você terá o link pronto para acessar.

---

## 🚀 Opção 3: Servidor VPS (Hostinger, DigitalOcean, AWS) - Avançado

Se você optar por uma VPS Linux, utilize o **PM2** (Gerenciador de Processos Node.js) em vez do Docker, para maior controle e performance pelo menor custo.

**Resumo de comandos no servidor VPS:**
```bash
# 1. Clone o repositório na sua VPS (ou faça upload por FTP/SCP)
# git clone [seu_repositorio]
# cd doce-infancia-gestao

# 2. Instale o Node.js e o PM2 (se já não estiverem instalados)
sudo apt update && sudo apt install nodejs npm
sudo npm install -g pm2

# 3. Instale as dependências
npm install --production

# 4. Crie o arquivo .env (preencha com suas senhas baseando-se no .env.example)
cp .env.example .env
nano .env

# 5. Inicie o app com o PM2
pm2 start server.js --name "doce-infancia" --env production

# 6. Salve o processo do PM2
pm2 save
pm2 startup
```
*Depois desse processo, você instalará o **Nginx** como proxy reverso para apontar seu domínio (ex: `doceinfancia.com.br`) para a porta 3000.*

---

## 📝 Próximos Passos
- Revise o arquivo `Dockerfile` (caso opte por Railway ou Render).
- Revise o arquivo `.env.example` e tenha em mente suas senhas fortes.
- Envie tudo (`git add .`, `git commit -m "preparando deploy"`, `git push`) para seu repositório remoto.
