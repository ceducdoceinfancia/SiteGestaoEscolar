const fs = require('fs');
const path = require('path');

const replacements = {
  "Educacao": "Educação",
  "educacao": "educação",
  "Instituicao": "Instituição",
  "instituicao": "instituição",
  "Infancia": "Infância",
  "infancia": "infância",
  "pedagogica": "pedagógica",
  "pedagógico": "pedagógico", // safety check
  "pedagogicos": "pedagógicos",
  "pedagogicas": "pedagógicas",
  "convivencia": "convivência",
  "coordenacao": "coordenação",
  "academico": "acadêmico",
  "avaliacoes": "avaliações",
  "Avaliacoes": "Avaliações",
  "notificacoes": "notificações",
  "frequencia": "frequência",
  "historico": "histórico",
  "Historico": "Histórico",
  "aprovaçoes": "aprovações",
  "aprovacoes": "aprovações",
  "dialogo": "diálogo",
  "continuo": "contínuo",
  "Conheca": "Conheça",
  "conheca": "conheça",
  "1o ao 5o ano": "1º ao 5º ano",
  "adaptacao": "adaptação",
  "adaptacoes": "adaptações",
  "participacao": "participação",
  "reunioes": "reuniões",
  "intervencoes": "intervenções",
  "comunicacao": "comunicação",
  "Comunicacao": "Comunicação",
  "estrategias": "estratégias",
  "Estrategias": "Estratégias",
  "periodicas": "periódicas",
  "etaria": "etária",
  "ludicidade": "ludicidade",
  "socioemocional": "socioemocional",
  "academica": "acadêmica",
  "patio": "pátio",
  "Patio": "Pátio",
  "Plantao": "Plantão",
  "plantao": "plantão",
  "responsaveis": "responsáveis",
  "Responsaveis": "Responsáveis",
  "secões": "seções",
  "secoes": "seções",
  "acoes": "ações",
  "Acoes": "Ações",
  "Avaliacao": "Avaliação",
  "avaliacao": "avaliação",
  "Familia": "Família",
  "familia": "família",
  "Familias": "Famílias",
  "familias": "famílias",
  "Atividades": "Atividades",
  "atividades": "atividades",
  "basicas": "básicas",
  "Basicas": "Básicas",
  "diaria": "diária",
  "Diaria": "Diária",
  "didatica": "didática",
  "didaticas": "didáticas"
};

const files = [
  path.join(__dirname, 'data', 'seed.js'),
  path.join(__dirname, 'data', 'db.json'),
  path.join(__dirname, 'public', 'index.html')
];

files.forEach(file => {
  if (fs.existsSync(file)) {
    let content = fs.readFileSync(file, 'utf8');
    let original = content;
    
    // Iterating carefully to only replace whole words (for most of them) to avoid partial replacement bugs
    for (const [word, replacement] of Object.entries(replacements)) {
      if (word === "1o ao 5o ano") {
        content = content.replace(/1o ao 5o ano/g, replacement);
      } else {
        const regex = new RegExp(`\\b${word}\\b`, 'g');
        content = content.replace(regex, replacement);
      }
    }
    
    if (content !== original) {
      fs.writeFileSync(file, content, 'utf8');
      console.log(`Updated accents in ${file}`);
    } else {
      console.log(`No changes needed in ${file}`);
    }
  }
});
