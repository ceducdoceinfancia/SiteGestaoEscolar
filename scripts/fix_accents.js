const fs = require('fs');
const path = require('path');

const replacements = {
    // A
    'Acao': 'Ação', 'acao': 'ação', 'Acoes': 'Ações', 'acoes': 'ações',
    'Academico': 'Acadêmico', 'academico': 'acadêmico',
    'Acesso rapido': 'Acesso rápido', 'acesso rapido': 'acesso rápido',
    'Adaptacao': 'Adaptação', 'adaptacao': 'adaptação',
    'Agencia': 'Agência', 'agencia': 'agência',
    'Alem': 'Além', 'alem': 'além',
    'Alimentacao': 'Alimentação', 'alimentacao': 'alimentação',
    'Analise': 'Análise', 'analise': 'análise',
    'Apoi-la': 'Apoiá-la', 'apoi-la': 'apoiá-la',
    'Apresentacao': 'Apresentação', 'apresentacao': 'apresentação',
    'Aprovacao': 'Aprovação', 'aprovacao': 'aprovação', 'Aprovacoes': 'Aprovações', 'aprovacoes': 'aprovações',
    'Area': 'Área', 'area': 'área', 'Areas': 'Áreas', 'areas': 'áreas',
    'Assegurar': 'Assegurar', // ok
    'Atencao': 'Atenção', 'atencao': 'atenção',
    'Avaliacao': 'Avaliação', 'avaliacao': 'avaliação', 'Avaliacoes': 'Avaliações', 'avaliacoes': 'avaliações',

    // B
    'Basica': 'Básica', 'basica': 'básica',
    'Beneficios': 'Benefícios', 'beneficios': 'benefícios',

    // C
    'Cenario': 'Cenário', 'cenario': 'cenário',
    'Ciencia': 'Ciência', 'ciencia': 'ciência', 'Ciencias': 'Ciências', 'ciencias': 'ciências',
    'Classificatorio': 'Classificatório', 'classificatorio': 'classificatório',
    'Cognetiva': 'Cognitiva', 'cognetiva': 'cognitiva',
    'Colegio': 'Colégio', 'colegio': 'colégio',
    'Comentarios': 'Comentários', 'comentarios': 'comentários',
    'Comunicacao': 'Comunicação', 'comunicacao': 'comunicação',
    'Comunicados': 'Comunicados',
    'Conclusao': 'Conclusão', 'conclusao': 'conclusão',
    'Condicoes': 'Condições', 'condicoes': 'condições',
    'Construcao': 'Construção', 'construcao': 'construção',
    'Conteudo': 'Conteúdo', 'conteudo': 'conteúdo',
    'Conviviencia': 'Convivência', 'conviviencia': 'convivência', 'Convivencia': 'Convivência', 'convivencia': 'convivência',
    'Convenio': 'Convênio', 'convenio': 'convênio', 'Convenios': 'Convênios', 'convenios': 'convênios',
    'Criacao': 'Criação', 'criacao': 'criação',
    'Crianca': 'Criança', 'crianca': 'criança', 'Criancas': 'Crianças', 'criancas': 'crianças',
    'Criterios': 'Critérios', 'criterios': 'critérios',
    'Curriculo': 'Currículo', 'curriculo': 'currículo',
    'Curricular': 'Curricular',

    // D
    'Decisoes': 'Decisões', 'decisoes': 'decisões',
    'Descricao': 'Descrição', 'descricao': 'descrição',
    'Desenvolvimento': 'Desenvolvimento',
    'Destaques do colegio': 'Destaques do colégio',
    'Diagnostico': 'Diagnóstico', 'diagnostico': 'diagnóstico',
    'Didatico': 'Didático', 'didatico': 'didático', 'Didaticos': 'Didáticos', 'didaticos': 'didáticos',
    'Direcao': 'Direção', 'direcao': 'direção',
    'Dinamica': 'Dinâmica', 'dinamica': 'dinâmica',
    'Duvida': 'Dúvida', 'duvida': 'dúvida', 'Duvidas': 'Dúvidas', 'duvidas': 'dúvidas',

    // E
    'Economico': 'Econômico', 'economico': 'econômico',
    'Edicao': 'Edição', 'edicao': 'edição',
    'Educacao': 'Educação', 'educacao': 'educação',
    'Educacional': 'Educacional',
    'EFI': 'EFI',
    'Eletronico': 'Eletrônico', 'eletronico': 'eletrônico',
    'Endereco': 'Endereço', 'endereco': 'endereço',
    'Ensino': 'Ensino',
    'Entao': 'Então', 'entao': 'então',
    'Epoca': 'Época', 'epoca': 'época',
    'Equilibrio': 'Equilíbrio', 'equilibrio': 'equilíbrio',
    'Espanhol': 'Espanhol',
    'Especializacao': 'Especialização', 'especializacao': 'especialização',
    'Espaco': 'Espaço', 'espaco': 'espaço', 'Espacos': 'Espaços', 'espacos': 'espaços',
    'Especifico': 'Específico', 'especifico': 'específico', 'Especificos': 'Específicos', 'especificos': 'específicos',
    'Estrutura': 'Estrutura',
    'Etaria': 'Etária', 'etaria': 'etária', 'etárias': 'etárias', 'Etárias': 'Etárias',
    'Etico': 'Ético', 'etico': 'ético',
    'Evolucao': 'Evolução', 'evolucao': 'evolução',
    'Exibicao': 'Exibição', 'exibicao': 'exibição',
    'Experiencias': 'Experiências', 'experiencias': 'experiências',
    'Exploracao': 'Exploração', 'exploracao': 'exploração',
    'Exposicao': 'Exposição', 'exposicao': 'exposição',

    // F
    'Familia': 'Família', 'familia': 'família', 'Familias': 'Famílias', 'familias': 'famílias',
    'Física': 'Física', 'fisica': 'física',
    'Frequencia': 'Frequência', 'frequencia': 'frequência',
    'Fundamental': 'Fundamental',

    // G
    'Gestao': 'Gestão', 'gestao': 'gestão',

    // H
    'Historico': 'Histórico', 'historico': 'histórico',
    'Horario': 'Horário', 'horario': 'horário',

    // I
    'Infancia': 'Infância', 'infancia': 'infância',
    'Informacao': 'Informação', 'informacao': 'informação', 'Informacoes': 'Informações', 'informacoes': 'informações',
    'Ingles': 'Inglês', 'ingles': 'inglês',
    'Inscricao': 'Inscrição', 'inscricao': 'inscrição',
    'Insercao': 'Inserção', 'insercao': 'inserção',
    'Instituicao': 'Instituição', 'instituicao': 'instituição',
    'Instrucoes': 'Instruções', 'instrucoes': 'instruções',
    'Invalido': 'Inválido', 'invalido': 'inválido', 'Invalida': 'Inválida', 'invalida': 'inválida',

    // J
    'Joao': 'João', 'joao': 'joão',

    // M
    'Março': 'Março',
    'Matricula': 'Matrícula', 'matricula': 'matrícula', 'Matriculas': 'Matrículas', 'matriculas': 'matrículas',
    'Matematica': 'Matemática', 'matematica': 'matemática', 'Matematicos': 'Matemáticos', 'matematicos': 'matemáticos',
    'Mediacao': 'Mediação', 'mediacao': 'mediação',
    'Medio': 'Médio', 'medio': 'médio',
    'Mes': 'Mês', 'mes': 'mês', 'Meses': 'Meses',
    'Metodo': 'Método', 'metodo': 'método',
    'Metodologico': 'Metodológico', 'metodologico': 'metodológico', 'Metodologicos': 'Metodológicos', 'metodologicos': 'metodológicos',
    'Modulos': 'Módulos', 'modulos': 'módulos',

    // N
    'Nao': 'Não', 'nao': 'não',
    'Necessario': 'Necessário', 'necessario': 'necessário',
    'Noticias': 'Notícias', 'noticias': 'notícias',
    'Notificacoes': 'Notificações', 'notificacoes': 'notificações',
    'Nuvem': 'Nuvem',

    // O
    'Obrigatorio': 'Obrigatório', 'obrigatorio': 'obrigatório', 'Obrigatoria': 'Obrigatória', 'obrigatoria': 'obrigatória',
    'Observacoes': 'Observações', 'observacoes': 'observações',
    'Online': 'Online',
    'Opcao': 'Opção', 'opcao': 'opção', 'Opcoes': 'Opções', 'opcoes': 'opções',
    'Orientacao': 'Orientação', 'orientacao': 'orientação', 'Orientacoes': 'Orientações', 'orientacoes': 'orientações',

    // P
    'Padrao': 'Padrão', 'padrao': 'padrão',
    'Pagina': 'Página', 'pagina': 'página', 'Paginas': 'Páginas', 'paginas': 'páginas',
    'Pedagogica': 'Pedagógica', 'pedagogica': 'pedagógica', 'Pedagogicas': 'Pedagógicas', 'pedagogicas': 'pedagógicas',
    'Pedagogico': 'Pedagógico', 'pedagogico': 'pedagógico', 'Pedagogicos': 'Pedagógicos', 'pedagogicos': 'pedagógicos',
    'Participacao': 'Participação', 'participacao': 'participação',
    'Periodo': 'Período', 'periodo': 'período', 'Periodos': 'Períodos', 'periodos': 'períodos',
    'Periodica': 'Periódica', 'periodica': 'periódica', 'Periodicas': 'Periódicas', 'periodicas': 'periódicas',
    'Polos': 'Polos',
    'Politicas': 'Políticas', 'politicas': 'políticas', 'Politico': 'Político', 'politico': 'político',
    'Pos-graduacao': 'Pós-graduação', 'pos-graduacao': 'pós-graduação',
    'Pratica': 'Prática', 'pratica': 'prática', 'Praticas': 'Práticas', 'praticas': 'práticas',
    'Premio': 'Prêmio', 'premio': 'prêmio',
    'Prevencao': 'Prevenção', 'prevencao': 'prevenção',
    'Privacidade': 'Privacidade',
    'Producao': 'Produção', 'producao': 'produção',
    'Profissao': 'Profissão', 'profissao': 'profissão',
    'Projecoes': 'Projeções', 'projecoes': 'projeções',
    'Progresso': 'Progresso',
    'Proprio': 'Próprio', 'proprio': 'próprio', 'Propria': 'Própria', 'propria': 'própria',
    'Psicologo': 'Psicólogo', 'psicologo': 'psicólogo',
    'Publico': 'Público', 'publico': 'público',

    // R
    'Rapido': 'Rápido', 'rapido': 'rápido', 'Rapidos': 'Rápidos', 'rapidos': 'rápidos', 'Rapida': 'Rápida', 'rapida': 'rápida',
    'Recebemos': 'Recebemos',
    'Recomposicao': 'Recomposição', 'recomposicao': 'recomposição',
    'Relaçao': 'Relação', 'relaçao': 'relação', 'Relacao': 'Relação', 'relacao': 'relação',
    'Relatorio': 'Relatório', 'relatorio': 'relatório', 'Relatorios': 'Relatórios', 'relatorios': 'relatórios',
    'Reuniao': 'Reunião', 'reuniao': 'reunião', 'Reunioes': 'Reuniões', 'reunioes': 'reuniões',
    'Resolucao': 'Resolução', 'resolucao': 'resolução',

    // S
    'Saude': 'Saúde', 'saude': 'saúde',
    'Secao': 'Seção', 'secao': 'seção',
    'Secretaria': 'Secretaria',
    'Seguranca': 'Segurança', 'seguranca': 'segurança',
    'Seminario': 'Seminário', 'seminario': 'seminário',
    'Sessao': 'Sessão', 'sessao': 'sessão',
    'Situacao': 'Situação', 'situacao': 'situação',
    'Socioemocional': 'Socioemocional', 'socioemocional': 'socioemocional',
    'Socioterritorial': 'Socioterritorial',

    // T
    'Tambem': 'Também', 'tambem': 'também',
    'Tecnica': 'Técnica', 'tecnica': 'técnica', 'Tecnicas': 'Técnicas', 'tecnicas': 'técnicas',
    'Tecnologico': 'Tecnológico', 'tecnologico': 'tecnológico',
    'Topico': 'Tópico', 'topico': 'tópico', 'Topicos': 'Tópicos', 'topicos': 'tópicos',
    'Transparencia': 'Transparência', 'transparencia': 'transparência',
    'Transicao': 'Transição', 'transicao': 'transição',
    'Técnologias': 'Tecnologias',
    'Três': 'Três',

    // U
    'Ultimo': 'Último', 'ultimo': 'último',
    'Unica': 'Única', 'unica': 'única',
    'Uniao': 'União', 'uniao': 'união',
    'Usuario': 'Usuário', 'usuario': 'usuário', 'Usuarios': 'Usuários', 'usuarios': 'usuários',

    // V
    'Valido': 'Válido', 'valido': 'válido', 'Valida': 'Válida', 'valida': 'válida',
    'Validacao': 'Validação', 'validacao': 'validação',
    'Veiculo': 'Veículo', 'veiculo': 'veículo',
    'Video': 'Vídeo', 'video': 'vídeo', 'Videos': 'Vídeos', 'videos': 'vídeos',
    'Visivel': 'Visível', 'visivel': 'visível',
    'Voce': 'Você', 'voce': 'você',

    // Outros
    // 'so ': 'só ' pode ser arriscado (ex: so long) melhor não substituir palavras curtas sem revisão
    'só lugar': 'só lugar', // fix in content manually if needed
};

// These words have context that needs care if short, but long enough ones are fine.
const filesToProcess = [
    path.join(__dirname, 'index.html'),
    path.join(__dirname, 'app.js'),
    path.join(__dirname, 'server.js')
];

function processFile(filePath) {
    if (!fs.existsSync(filePath)) {
        console.error('File not found:', filePath);
        return;
    }
    let content = fs.readFileSync(filePath, 'utf8');
    let originalContent = content;
    let modifications = 0;

    for (const [key, value] of Object.entries(replacements)) {
        // Escape string for regex
        // Word boundary regex that correctly matches start/end of words
        // \b doesn't work well with accented characters in JS sometimes, but we are looking for UNACCENTED ascii words
        // so \b is perfectly fine for finding 'instituicao', 'nao', etc.
        const regex = new RegExp(`\\b${key}\\b`, 'g');
        content = content.replace(regex, (match) => {
            // Special case: we do not want to replace internal code like css class "home-instituicao", but HTML has classes.
            // E.g., class="instituicao-section" -> class="instituição-section". This would break CSS!
            // So let's only do it if the replacement is safe.
            return value;
        });
    }

    // To prevent breaking HTML tags and classes, a better approach is to apply replacements ONLY in text nodes or string literals.
    // Wait, `\b` will match `div class="instituicao"`. This is bad. We must avoid replacing inside HTML attributes and JS properties when they are keys or classes.
}

console.log("Script draft started. Using a safer regex logic...");
