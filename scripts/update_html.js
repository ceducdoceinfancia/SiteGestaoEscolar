const fs = require('fs');

const htmlPath = 'index.html';
let html = fs.readFileSync(htmlPath, 'utf8');

const newSections = `
        <section class="institution-section">
          <h3 class="section-title">Contexto Socioterritorial</h3>
          <div class="institution-about-grid">
            <article class="card">
              <h4>Inserção e Atendimento</h4>
              <p>
                O Centro Educacional Doce Infância está situado no Bairro Novo Aleixo, zona norte de Manaus/AM, atendendo famílias do próprio bairro e do entorno. Assumimos o compromisso com o acolhimento, cuidado e a aprendizagem, promovendo o desenvolvimento integral na Educação Infantil e garantindo a alfabetização das crianças no Ensino Fundamental I.
              </p>
              <p>
                Nosso território caracteriza-se pela diversidade sociocultural, o que demanda ações de fortalecimento do vínculo entre escola e família, rotinas claras e comunicação efetiva para apoiar o estudante.
              </p>
            </article>

            <article class="card">
              <h4>Nossas Respostas Institucionais</h4>
              <ul class="list">
                <li>Fortalecimento contínuo do vínculo escola-família e devolutivas por evidências.</li>
                <li>Projetos de leitura e ampliação de repertório cultural na Educação Infantil e Fundamental I.</li>
                <li>Diagnóstico, monitoramento e recomposição de aprendizagens.</li>
                <li>Mediação, cultura de paz e prevenção de conflitos.</li>
              </ul>
            </article>
          </div>
        </section>

        <section class="institution-section">
          <h3 class="section-title">Objetivos Estratégicos</h3>
          <div class="institution-segments" style="grid-template-columns: repeat(auto-fit, minmax(280px, 1fr));">
            <article class="card">
              <h4>Direito à Educação e Equidade</h4>
              <p>
                Apoios, intervenções e acompanhamento garantindo a aprendizagem de todos os estudantes por meio da recomposição contínua (EF1) e documentação pedagógica (EI).
              </p>
            </article>

            <article class="card">
              <h4>Alfabetização e Raciocínio Lógico</h4>
              <p>
                Consolidação da alfabetização, fluência leitora e uso de resolução de problemas e jogos matemáticos integrados a situações do cotidiano.
              </p>
            </article>

            <article class="card">
              <h4>Competências Socioemocionais</h4>
              <p>
                Promoção de rodas socioemocionais, ética, autonomia, práticas restaurativas e cultura de paz no ambiente escolar.
              </p>
            </article>
            
            <article class="card">
              <h4>Ambientes Felizes e Seguros</h4>
              <p>
                Garantia de proteção integral e bem-estar, com rotinas de cuidado, monitoramento e acolhimento em espaços planejados para a primeira infância e o EF1.
              </p>
            </article>
          </div>
        </section>

        <section class="institution-section">
          <h3 class="section-title">Metodologias e Rotinas Pedagógicas</h3>
          <div class="institution-timeline" style="grid-template-columns: repeat(auto-fit, minmax(220px, 1fr));">
            <article class="timeline-item card">
              <h4>Ambientes de Aprendizagem</h4>
              <p>Organização intencional dos espaços (cantinhos/estações) focados na exploração e autonomia.</p>
            </article>
            <article class="timeline-item card">
              <h4>Projetos Integradores</h4>
              <p>Atividades interdisciplinares com temas centrais, problemas geradores e socialização das descobertas.</p>
            </article>
            <article class="timeline-item card">
              <h4>Ensino Explícito</h4>
              <p>Quando necessário, para construir as bases da alfabetização, ortografia e estratégias matemáticas.</p>
            </article>
            <article class="timeline-item card">
              <h4>Rotinas e Investigação</h4>
              <p>Aprendizagem baseada em perguntas, leitura diária e rodas de conversa orientadas para o estudante.</p>
            </article>
          </div>
        </section>

        <section class="institution-section">
          <h3 class="section-title">Inclusão, Acessibilidade e Parceria com a Família</h3>
          <div class="institution-about-grid">
            <article class="card">
              <h4>Educação Inclusiva Transversal</h4>
              <p>
                A ausência de laudo não impede o atendimento. Construímos Planos Educacionais Individualizados (PEI/PAI), realizamos adaptações razoáveis de tempo, materiais e avaliações e priorizamos o desenvolvimento e aprendizagens de estudantes com TEA e Síndrome de Down, entre outras necessidades.
              </p>
            </article>
            <article class="card">
              <h4>Rede de Proteção com as Famílias</h4>
              <p>
                A escola pactua rotinas e apoios através de reuniões bimestrais, plantões formativos e canais oficiais de comunicação, visando engajamento, prevenção e monitoramento escolar para o bem-estar do aluno.
              </p>
            </article>
          </div>
        </section>
`;

// Insert the new sections after the first section (Sobre a escola)
let regexToReplace = /(<section class="institution-section">\s*<h3 class="section-title">Missao, visao e valores<\/h3>)/;
let newHtml = html.replace(regexToReplace, newSections + '\n        $1');

fs.writeFileSync(htmlPath, newHtml);
console.log('Added new sections from PPP to index.html.');
