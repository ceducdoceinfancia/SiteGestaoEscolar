const fs = require('fs');

const dbPath = './data/db.json';
const seedPath = './data/seed.js';

let db = JSON.parse(fs.readFileSync(dbPath, 'utf8'));

// Apply PPP texts to Home, Instituição, etc.
const pppTexts = {
  // Instituição / Home Missao
  "txt_0029": "Garantir educação de qualidade social, com acolhimento, cuidado e aprendizagem, promovendo desenvolvimento integral na Educação Infantil e progressão das aprendizagens no Ensino Fundamental I, com equidade, inclusão e participação das famílias.",
  "txt_0031": "Ser referência local em educação infantil e anos iniciais, com gestão participativa, práticas inclusivas e resultados de aprendizagem construídos com a família.",

  // Valores
  "txt_0033": "Respeito à infância e aos direitos de aprendizagem",
  "txt_0034": "Equidade, inclusão e valorização da diversidade",
  "txt_0035": "Cultura de paz, diálogo e ética nas relações",
  "txt_0036": "Corresponsabilidade entre escola e família",
  "txt_0041": "A escola no Bairro Novo Aleixo opera em turnos de 4 horas (Manhã e Tarde), focada no desenvolvimento integral e na alfabetização.",

  // Ensino / Transição / Avaliação
  "txt_0157": "Na Educação Infantil, a criança é reconhecida como sujeito histórico, de direitos e protagonista de experiências. Aprende e se desenvolve por meio de interações e brincadeiras nas 4 horas diárias.",
  "txt_0158": "Educação Infantil (Maternal I ao Jardim II)",
  "txt_0159": "O cuidar e o educar são indissociáveis. A rotina integra alimentação, higiene, descanso e aprendizagem guiada pela ludicidade.",
  "txt_0160": "Direitos de aprendizagem da BNCC assegurados: Conviver, Brincar, Participar, Explorar, Expressar e Conhecer-se.",
  "txt_0161": "Múltiplas linguagens, ambientes elaborados e interações diárias moldam os 5 campos de experiências estruturando o processo formativo.",

  "txt_0164": "A avaliação na Educação Infantil é formativa e processual, sem caráter classificatório, sendo baseada na observação sistemática do desenvolvimento diário. Construímos uma robusta documentação pedagógica e elaboramos portfólios, produzindo relatórios bimestrais focados nos avanços da criança.",

  "txt_0167": "Ensino Fundamental I: Do 1º ao 5º ano o estudante é um sujeito ativo durante o processo de aprendizagem, com foco em fluência leitora e letramento.",
  "txt_0168": "Matemática orientada ao raciocínio lógico investigativo e à resolução de problemas aplicados nas rotinas interdisciplinares.",
  "txt_0169": "A escola assegura a progressão contínua das habilidades com acompanhamento constante, diagnósticos de recomposição e ensino explícito.",

  "txt_0176": "A avaliação no Ensino Fundamental I é estritamente diagnóstica, formativa e paralela. Fundamentada em evidências, a equipe docente utiliza rubricas transparentes, mapeamento de habilidades e intervenções planejadas assegurando reensino estruturado em pequenos grupos.",

  // Inclusão
  "txt_0188": "Educação Inclusiva Transversal",
  "txt_0189": "Asseguramos matrícula e ambiente acolhedor a todos sem exigência prêvia de laudo. A inclusão ocorre com as devidas adaptações pedagógicas de tempo/metodologia e adoção de Planos Educacionais Individualizados (PEI/PAI) contínuos para estudantes com TEA, Síndrome de Down e demais.",

  "pageherosegurancasub": "Garantimos proteção integral, mediação de conflitos, manejo de emergências e controle rígido no protocolo de acesso das crianças.",

  "pageherocomunicacaosub": "Comunicação fundamentada na corresponsabilidade e clareza, realizada via portal e reuniões regulares estabelecendo parceria entre família e escola."
};

Object.assign(db.siteContent.texts, pppTexts);
fs.writeFileSync(dbPath, JSON.stringify(db, null, 2));
console.log('updated db.json texts');

// Update seed.js
let seedContent = fs.readFileSync(seedPath, 'utf8');
const stringifiedTexts = JSON.stringify(db.siteContent.texts, null, 4).replace(/^/gm, '      ').trim();
seedContent = seedContent.replace(
  /texts:\s*\{[^}]*\}/,
  `texts: ${stringifiedTexts}`
);
fs.writeFileSync(seedPath, seedContent);
console.log('updated seed.js texts');
