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
    'Atencao': 'Atenção', 'atencao': 'atenção',
    'Atualizacao': 'Atualização', 'atualizacao': 'atualização',
    'Avaliacao': 'Avaliação', 'avaliacao': 'avaliação', 'Avaliacoes': 'Avaliações', 'avaliacoes': 'avaliações',

    // B
    'Basica': 'Básica', 'basica': 'básica',
    'Beneficios': 'Benefícios', 'beneficios': 'benefícios',

    // C
    'Cenario': 'Cenário', 'cenario': 'cenário',
    'Ciencia': 'Ciência', 'ciencia': 'ciência', 'Ciencias': 'Ciências', 'ciencias': 'ciências',
    'Classificatorio': 'Classificatório', 'classificatorio': 'classificatório',
    'Colegio': 'Colégio', 'colegio': 'colégio',
    'Comentarios': 'Comentários', 'comentarios': 'comentários',
    'Comunicacao': 'Comunicação', 'comunicacao': 'comunicação',
    'Conclusao': 'Conclusão', 'conclusao': 'conclusão',
    'Condicoes': 'Condições', 'condicoes': 'condições',
    'Confirmacao': 'Confirmação', 'confirmacao': 'confirmação',
    'Construcao': 'Construção', 'construcao': 'construção',
    'Conteudo': 'Conteúdo', 'conteudo': 'conteúdo',
    'Convivencia': 'Convivência', 'convivencia': 'convivência', 'Conviviencia': 'Convivência', 'conviviencia': 'convivência',
    'Convenio': 'Convênio', 'convenio': 'convênio', 'Convenios': 'Convênios', 'convenios': 'convênios',
    'Coordenacao': 'Coordenação', 'coordenacao': 'coordenação',
    'Criacao': 'Criação', 'criacao': 'criação',
    'Crianca': 'Criança', 'crianca': 'criança', 'Criancas': 'Crianças', 'criancas': 'crianças',
    'Criterios': 'Critérios', 'criterios': 'critérios',
    'Curriculo': 'Currículo', 'curriculo': 'currículo',

    // D
    'Decisoes': 'Decisões', 'decisoes': 'decisões',
    'Descricao': 'Descrição', 'descricao': 'descrição',
    'Diagnostico': 'Diagnóstico', 'diagnostico': 'diagnóstico',
    'Didatico': 'Didático', 'didatico': 'didático', 'Didaticos': 'Didáticos', 'didaticos': 'didáticos',
    'Direcao': 'Direção', 'direcao': 'direção',
    'Dinamica': 'Dinâmica', 'dinamica': 'dinâmica',
    'Documentacao': 'Documentação', 'documentacao': 'documentação',
    'Duvida': 'Dúvida', 'duvida': 'dúvida', 'Duvidas': 'Dúvidas', 'duvidas': 'dúvidas',

    // E
    'Economico': 'Econômico', 'economico': 'econômico',
    'Edicao': 'Edição', 'edicao': 'edição',
    'Educacao': 'Educação', 'educacao': 'educação',
    'Eletronico': 'Eletrônico', 'eletronico': 'eletrônico',
    'Endereco': 'Endereço', 'endereco': 'endereço',
    'Entao': 'Então', 'entao': 'então',
    'Epoca': 'Época', 'epoca': 'época',
    'Equilibrio': 'Equilíbrio', 'equilibrio': 'equilíbrio',
    'Espanhol': 'Espanhol', 'Espanhois': 'Espanhóis',
    'Especializacao': 'Especialização', 'especializacao': 'especialização',
    'Espaco': 'Espaço', 'espaco': 'espaço', 'Espacos': 'Espaços', 'espacos': 'espaços',
    'Especifico': 'Específico', 'especifico': 'específico', 'Especificos': 'Específicos', 'especificos': 'específicos',
    'Etaria': 'Etária', 'etaria': 'etária', 'etarias': 'etárias', 'Etarias': 'Etárias',
    'Etico': 'Ético', 'etico': 'ético',
    'Evolucao': 'Evolução', 'evolucao': 'evolução',
    'Exibicao': 'Exibição', 'exibicao': 'exibição',
    'Experiencias': 'Experiências', 'experiencias': 'experiências',
    'Exploracao': 'Exploração', 'exploracao': 'exploração',
    'Exposicao': 'Exposição', 'exposicao': 'exposição',

    // F
    'Familia': 'Família', 'familia': 'família', 'Familias': 'Famílias', 'familias': 'famílias',
    'Fisica': 'Física', 'fisica': 'física',
    'Formacao': 'Formação', 'formacao': 'formação',
    'Frequencia': 'Frequência', 'frequencia': 'frequência',

    // G
    'Gestao': 'Gestão', 'gestao': 'gestão',

    // H
    'Historico': 'Histórico', 'historico': 'histórico',
    'Horario': 'Horário', 'horario': 'horário',

    // I
    'Identificacao': 'Identificação', 'identificacao': 'identificação',
    'Incorporacao': 'Incorporação', 'incorporacao': 'incorporação',
    'Infancia': 'Infância', 'infancia': 'infância',
    'Informacao': 'Informação', 'informacao': 'informação', 'Informacoes': 'Informações', 'informacoes': 'informações',
    'Ingles': 'Inglês', 'ingles': 'inglês',
    'Inscricao': 'Inscrição', 'inscricao': 'inscrição',
    'Insercao': 'Inserção', 'insercao': 'inserção',
    'Instituicao': 'Instituição', 'instituicao': 'instituição',
    'Instrucoes': 'Instruções', 'instrucoes': 'instruções',
    'Invalido': 'Inválido', 'invalido': 'inválido', 'Invalida': 'Inválida', 'invalida': 'inválida',

    // L
    'Localizacao': 'Localização', 'localizacao': 'localização',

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
    'Navegacao': 'Navegação', 'navegacao': 'navegação',
    'Necessario': 'Necessário', 'necessario': 'necessário',
    'Noticias': 'Notícias', 'noticias': 'notícias', 'Noticia': 'Notícia', 'noticia': 'notícia',
    'Notificacoes': 'Notificações', 'notificacoes': 'notificações',

    // O
    'Obrigatorio': 'Obrigatório', 'obrigatorio': 'obrigatório', 'Obrigatoria': 'Obrigatória', 'obrigatoria': 'obrigatória',
    'Observacao': 'Observação', 'observacao': 'observação', 'Observacoes': 'Observações', 'observacoes': 'observações',
    'Opcao': 'Opção', 'opcao': 'opção', 'Opcoes': 'Opções', 'opcoes': 'opções',
    'Organizacao': 'Organização', 'organizacao': 'organização',
    'Orientacao': 'Orientação', 'orientacao': 'orientação', 'Orientacoes': 'Orientações', 'orientacoes': 'orientações',
    'Otimo': 'Ótimo', 'otimo': 'ótimo', 'Otimizacao': 'Otimização', 'otimizacao': 'otimização',

    // P
    'Padrao': 'Padrão', 'padrao': 'padrão',
    'Pagina': 'Página', 'pagina': 'página', 'Paginas': 'Páginas', 'paginas': 'páginas',
    'Pedagogica': 'Pedagógica', 'pedagogica': 'pedagógica', 'Pedagogicas': 'Pedagógicas', 'pedagogicas': 'pedagógicas',
    'Pedagogico': 'Pedagógico', 'pedagogico': 'pedagógico', 'Pedagogicos': 'Pedagógicos', 'pedagogicos': 'pedagógicos',
    'Participacao': 'Participação', 'participacao': 'participação',
    'Periodo': 'Período', 'periodo': 'período', 'Periodos': 'Períodos', 'periodos': 'períodos',
    'Periodica': 'Periódica', 'periodica': 'periódica', 'Periodicas': 'Periódicas', 'periodicas': 'periódicas',
    'Politicas': 'Políticas', 'politicas': 'políticas', 'Politico': 'Político', 'politico': 'político',
    'Pos-graduacao': 'Pós-graduação', 'pos-graduacao': 'pós-graduação',
    'Pratica': 'Prática', 'pratica': 'prática', 'Praticas': 'Práticas', 'praticas': 'práticas',
    'Premio': 'Prêmio', 'premio': 'prêmio',
    'Prestacao': 'Prestação', 'prestacao': 'prestação',
    'Prevencao': 'Prevenção', 'prevencao': 'prevenção',
    'Producao': 'Produção', 'producao': 'produção',
    'Profissao': 'Profissão', 'profissao': 'profissão',
    'Projecoes': 'Projeções', 'projecoes': 'projeções',
    'Proprio': 'Próprio', 'proprio': 'próprio', 'Propria': 'Própria', 'propria': 'própria',
    'Psicologo': 'Psicólogo', 'psicologo': 'psicólogo',
    'Publico': 'Público', 'publico': 'público',

    // R
    'Rapido': 'Rápido', 'rapido': 'rápido', 'Rapidos': 'Rápidos', 'rapidos': 'rápidos', 'Rapida': 'Rápida', 'rapida': 'rápida',
    'Recomposicao': 'Recomposição', 'recomposicao': 'recomposição',
    'Relaçao': 'Relação', 'relaçao': 'relação', 'Relacao': 'Relação', 'relacao': 'relação', 'Relacoes': 'Relações', 'relacoes': 'relações',
    'Relatorio': 'Relatório', 'relatorio': 'relatório', 'Relatorios': 'Relatórios', 'relatorios': 'relatórios',
    'Requisicao': 'Requisição', 'requisicao': 'requisição',
    'Reuniao': 'Reunião', 'reuniao': 'reunião', 'Reunioes': 'Reuniões', 'reunioes': 'reuniões',
    'Resolucao': 'Resolução', 'resolucao': 'resolução',

    // S
    'Saude': 'Saúde', 'saude': 'saúde',
    'Secao': 'Seção', 'secao': 'seção',
    'Seguranca': 'Segurança', 'seguranca': 'segurança',
    'Seminario': 'Seminário', 'seminario': 'seminário',
    'Sessao': 'Sessão', 'sessao': 'sessão',
    'Situacao': 'Situação', 'situacao': 'situação',
    'Solicitacao': 'Solicitação', 'solicitacao': 'solicitação',

    // T
    'Tambem': 'Também', 'tambem': 'também',
    'Tecnica': 'Técnica', 'tecnica': 'técnica', 'Tecnicas': 'Técnicas', 'tecnicas': 'técnicas',
    'Tecnologico': 'Tecnológico', 'tecnologico': 'tecnológico',
    'Topico': 'Tópico', 'topico': 'tópico', 'Topicos': 'Tópicos', 'topicos': 'tópicos',
    'Transparencia': 'Transparência', 'transparencia': 'transparência',
    'Transicao': 'Transição', 'transicao': 'transição',
    'Técnologias': 'Tecnologias', 'Tecnologias': 'Tecnologias',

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
    'Visualizacao': 'Visualização', 'visualizacao': 'visualização',
    'Voce': 'Você', 'voce': 'você',

    'Acesso rapido': 'Acesso rápido',
    'acesso rapido': 'acesso rápido',
    'só lugar': 'só lugar'
};

const filesToProcess = [
    path.join(__dirname, 'index.html'),
    path.join(__dirname, 'app.js'),
    path.join(__dirname, 'server.js')
];

let totalModifications = 0;

for (const filePath of filesToProcess) {
    if (!fs.existsSync(filePath)) {
        console.error('File not found:', filePath);
        continue;
    }

    let content = fs.readFileSync(filePath, 'utf8');
    let originalContent = content;
    let modifications = 0;

    for (const [key, value] of Object.entries(replacements)) {
        // Only replace instances that are NOT part of a code identifier.
        // Specifically, we do not want to replace things inside hyphens (classes),
        // equal signs (attributes like class="..."), paths (a/b/c)
        // We use a regex the allows whitespace, punctuation, quotes, > and <
        // The negative lookbehind guarantees the character before is NOT a letter, number, hyphen, underscore, slash, or equal sign
        // The negative lookahead guarantees the character after is NOT a letter, number, hyphen, underscore, or equal sign

        // Also, we want to allow replacing inside strings: "instituicao", but not if it's "institution"
        // Wait, replacing "instituicao" inside string is fine as long as there is no CSS/data-attr expectation.
        // The only JS expectations we found for 'instituicao' was keys inside the app.js MEDIA_FIELD_OPTIONS which is fine to accent.
        // The main risk is replacing CSS classes like `institution-section` (not instituicao) which is handled.
        // Let's ensure '-instituicao' or 'instituicao-' is ignored to protect hypothetical classes.
        // And 'data-edit-key="pageHeroAvaliacaoTitle"' is ignored because it's CamelCase (so the \b word is AvaliacaoTitle, wait, no, \b in JS regex splits between 'Avaliacao' and 'Title'? NO, 'AvaliacaoTitle' is one word character group. \b is boundary with NON-WORD chars. So it won't match "Avaliacao" inside "AvaliacaoTitle".

        // So \b is safe from CamelCase!
        // What about "instituicao" in `id="instituicao"`?
        // It's technically safer to just ignore matches that border a '=' or '-' 

        const regex = new RegExp(`(?<![a-zA-Z0-9_\\-=])\\b${key}\\b(?![a-zA-Z0-9_\\-])`, 'g');

        content = content.replace(regex, (match) => {
            modifications++;
            return value;
        });
    }

    if (content !== originalContent) {
        fs.writeFileSync(filePath, content, 'utf8');
        console.log(`Modified ${filePath} - ${modifications} changes`);
        totalModifications += modifications;
    } else {
        console.log(`No changes for ${filePath}`);
    }
}

console.log(`Finished processing. Total changes: ${totalModifications}`);
