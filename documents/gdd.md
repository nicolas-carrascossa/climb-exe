<div align="center">
  <img src="../documents/assets/img/inteli.png">
</div>


# GDD - Game Design Document - Módulo 1 - Inteli

## Nome do Grupo: Climb.exe

#### Nomes dos integrantes do grupo
Leonardo Augusto Afonso, Luiz Eduardo Assis Campos, Melissa Leonel D’Angelo, Nicolas Rigolin Carrascossa, Vanessa Carli Andrade e Vitor Medrado Lisboa.

## Sumário

[1. Introdução](#c1)

[2. Visão Geral do Jogo](#c2)

[3. Game Design](#c3)

[4. Desenvolvimento do jogo](#c4)

[5. Casos de Teste](#c5)

[6. Conclusões e trabalhos futuros](#c6)

[7. Referências](#c7)

[Anexos](#c8)

<br>

# <a name="c1"></a>1. Introdução (sprints 1 a 4)

## 1.1. Plano Estratégico do Projeto

### 1.1.1. Contexto da indústria (sprint 2)

Configuram-se como principais players da indústria EdTech a IBM (por meio do programa IBM SkillsBuild), Coursera, Udemy, LinkedIn (com a plataforma LinkedIn Learning) e Alura, que competem na oferta de cursos, certificações e trilhas de capacitação profissional. Os modelos de negócio incluem plataformas gratuitas financiadas por grandes empresas de tecnologia, assinaturas pagas, venda direta ao consumidor e soluções corporativas de treinamento. Além disso, o setor também apresenta iniciativas baseadas em jogos educacionais (serious games) como estratégia de aprendizagem. Segundo o relatório Future of Jobs do World Economic Forum (2023), observa-se crescimento na formação em inteligência artificial e em habilidades práticas voltadas ao mercado de trabalho, além da expansão de certificações digitais e da integração entre educação e empregabilidade.

#### 1.1.1.1. Modelo de 5 Forças de Porter (sprint 2)

##### Análise da Ameaça de Produtos ou Serviços Substitutos

No contexto do jogo educativo em desenvolvimento para a IBM SkillsBuild, os produtos ou serviços substitutos não são outros jogos corporativos, mas sim os métodos alternativos que o aluno pode adotar para adquirir o mesmo conhecimento, ou as plataformas para onde ele pode desviar sua atenção caso não queira investir tempo na nossa solução.

Com base nisso, os principais substitutos identificados foram os cursos tradicionais em vídeo e EAD, como a Udemy, o Coursera e a Khan Academy; materiais de leitura, como livros e e-books; inteligências artificiais generativas, como o Gemini, Claude, ChatGPT e DeepSeek; além das plataformas de lazer, como as redes sociais, que competem com o nosso projeto em relação à atenção despendida pelo usuário.

Entre os possíveis substitutos, o YouTube e as inteligências artificiais se destacam por se tratarem de ferramentas gratuitas e de fácil acesso, que oferecem uma vasta gama de conteúdos sobre os mais diversos assuntos, apresentados de maneira organizada e bem estruturada. Porém, as redes sociais acabam sendo muito mais atrativas do que a realização de um curso para a maioria dos usuários, estando relacionadas aos estímulos de prazer liberados ao participar de uma atividade estimulante (Forbes Brasil).

Portanto, a ameaça em relação aos produtos substitutos é alta. Praticamente todos os substitutos analisados apresentam vantagens substanciais por serem gratuitos (ou de custo muito baixo) e, principalmente, por oferecerem caminhos de menor resistência mental. O ensino tradicional, o YouTube e o ChatGPT são muito mais fáceis de consumir. Como o nosso jogo exige que o usuário atue de forma ativa e estratégica, interpretando cenários corporativos, enfrentando as consequências de uma IA maliciosa e resolvendo puzzles para ascender na empresa, o esforço cognitivo inicial é maior.

##### Análise da Ameaça de Novos Entrantes

No cenário de tecnologias educacionais voltadas para a capacitação profissional, a ameaça de novos entrantes refere-se à facilidade com que novas empresas ou startups podem desenvolver jogos ou simulações similares e disputar o mesmo espaço — neste caso, a plataforma da IBM SkillsBuild.

As principais barreiras enfrentadas por novas empresas que desejam ingressar nesse mercado seriam, principalmente, o investimento inicial e a necessidade de tecnologia para desenvolver uma proposta que fuja dos quizzes tradicionais e modelos de ensino comuns, adotando uma abordagem mais interativa e gamificada. Somam-se a isso o conhecimento técnico especializado em inteligência artificial, além da credibilidade e da força de marca exigidas para se impor no mercado.

A entrada de novas empresas traria alterações significativas, como o acirramento da competição e, consequentemente, uma queda nos preços das plataformas pagas. Por outro lado, mudanças positivas também poderiam ser observadas, como o aumento da inovação e a melhoria contínua dos sistemas tecnológicos.

Portanto, a ameaça de novos entrantes é considerada de média a baixa. Embora o setor de EdTech (tecnologia educacional) esteja em expansão, o subnicho de simulações corporativas interativas com foco em ética em inteligência artificial é altamente complexo. O alto custo de desenvolvimento de software, a necessidade de conhecimento técnico aprofundado e a exigência de extrema credibilidade institucional formam um escudo protetor forte para projetos que já estão estabelecidos ou que nascem em parceria com gigantes da tecnologia.

##### Análise do Poder de Barganha dos Clientes

Ao avaliar o comportamento dos usuários do curso, percebe-se que eles possuem uma infinidade de opções à sua disposição. Como mapeado na análise de produtos substitutos, o mercado oferece desde plataformas tradicionais (Udemy, Coursera) até o YouTube e inteligências artificiais de acesso aberto. Devido a essa abundância de alternativas, a facilidade para trocar de plataforma é imensa. O custo de mudança para o usuário (switching cost) é praticamente nulo: se o jogo não o cativar nos primeiros minutos, basta fechar a aba do navegador e iniciar um vídeo concorrente.

Além de terem muitas opções, esses clientes são extremamente sensíveis a preço. O público que busca capacitação em plataformas como a IBM SkillsBuild geralmente procura alternativas gratuitas, subsidiadas ou de baixo custo. Exatamente por terem acesso a um oceano de conteúdos gratuitos na internet, o nível de exigência por qualidade técnica e de conteúdo se torna altíssimo. Para que o aluno decida investir seu tempo resolvendo puzzles e acompanhando a jornada do estagiário contra uma IA maliciosa, a experiência deve ser impecável. Qualquer falha técnica na mecânica de arrastar e soltar imagens, ou qualquer tédio na narrativa, será motivo para o abandono imediato.

Por esses fatores, o poder de barganha dos clientes é considerado alto. Quando o cliente tem muitas opções, seu poder dita as regras do jogo. A facilidade extrema de migração para outras plataformas, combinada com a alta sensibilidade a preço e a forte exigência por uma experiência de usuário de altíssima qualidade, coloca o aluno em uma posição de grande controle. Para reter esse cliente e diminuir a evasão, o nosso projeto não pode ser apenas "educativo"; ele é obrigado a entregar um nível de entretenimento, fluidez e interatividade que justifique a escolha do usuário em permanecer na nossa simulação corporativa em vez de buscar o caminho mais fácil nos métodos de ensino tradicionais.

##### Análise do Poder de Barganha dos Fornecedores

Neste cenário tecnológico, os fornecedores são os provedores de infraestrutura digital, as ferramentas de criação e, principalmente, os conhecimentos, habilidades, experiências e criatividade para tirar a simulação corporativa do papel com a máxima qualidade.

Os principais fornecedores deste projeto dividem-se em duas categorias. A primeira abrange a infraestrutura e as ferramentas de software, como motores gráficos para a criação do jogo, plataformas de hospedagem em nuvem e sistemas de banco de dados. A segunda categoria, que se mostra muito mais crítica, envolve os talentos altamente qualificados, como desenvolvedores de software capazes de programar as mecânicas interativas de arrastar imagens e caixas de texto de forma fluida; designers de UI/UX focados em gamificação; e especialistas em inteligência artificial e ética corporativa, que são fundamentais para a construção de um enredo verossímil sobre o uso da IA de má-fé e a ascensão do estagiário.

Por outro lado, quando analisamos o capital humano, o cenário se inverte. Profissionais de tecnologia que unem profundo conhecimento em programação de jogos, design de interfaces e narrativa corporativa são raros e extremamente especializados. Como consequência direta dessa alta especialização, eles cobram valores elevados por seus serviços. Além disso, a facilidade de troca é muito baixa: substituir a equipe principal de desenvolvedores ou o especialista em IA no meio da criação do projeto gera um custo de transição altíssimo, acarretando atrasos no cronograma, retrabalho e possível perda da identidade do jogo.

Tendo isso em mente, o poder de barganha dos fornecedores é considerado médio/alto. Embora a tecnologia de base seja abundante, o sucesso do nosso projeto para diminuir a evasão depende visceralmente da qualidade da execução técnica e narrativa humana. A escassez de profissionais que dominam essas áreas específicas de forma simultânea confere a esses especialistas um alto poder de negociação e dita os custos e prazos de desenvolvimento da nossa solução.

##### Análise da Rivalidade entre Concorrentes Existentes

Ao analisar as rivalidades entre concorrentes existentes no mercado de EdTech, destacam-se como concorrentes diretos do IBM SkillsBuild: Coursera (e Coursera for Business), LinkedIn Learning, Udemy (e Udemy Business), Skillsoft (Percipio) e Pluralsight. Essas plataformas competem com a IBM tanto no atendimento a clientes individuais quanto no desenvolvimento profissional e acadêmico, oferecendo cursos online, trilhas de carreira, certificações e programas de desenvolvimento profissional.

Haja vista a presença de múltiplas plataformas globais com grande escala de usuários, extensos catálogos de cursos e a forte atuação na indústria, intensifica-se a disputa pelo mercado, configurando um ambiente altamente competitivo, no qual as empresas disputam concomitantemente usuários individuais, parcerias institucionais e organizações. Nesse contexto, as plataformas adotam diferentes estratégias para lidar com essa competitividade, como assinaturas mensais e anuais, venda individual de cursos, planos corporativos negociados por volume e modelos com acesso parcial gratuito.

Com isso, a sensibilidade dos consumidores é ampliada ao custo-benefício e o poder de precificação de cada empresa é reduzido, resultando em margens mais estreitas e na necessidade de grande escala operacional para a sustentabilidade financeira, assim, é evidenciada uma grande guerra de preços.

A diferenciação do setor, configura-se como moderada, já que, os principais fatores de disparidade incluem: amplitude de catálogo (Udemy e LinkedIn Learning), parcerias acadêmicas e certificações reconhecidas (Coursera), portfólio corporativo robusto (Skillsoft), e foco técnico com avaliações de habilidades e personalização tecnológica (Pluralsight). entretanto, tais estratégias tendem a ser rapidamente replicadas, reduzindo as vantagens competitivas no longo prazo .

Ademais, o setor de EdTech apresenta movimentos claros de consolidação, com aquisições e fusões que visam ampliar escala, portfólio e presença no mercado. Um exemplo recente é o anúncio da aquisição da Udemy pela Coursera, com o objetivo de fortalecer a atuação em capacitação digital e treinamento em áreas como inteligência artificial. Esses movimentos indicam a busca por vantagem competitiva sustentável em um mercado já altamente concorrido, caracterizando-o como bem consolidado.

Por fim, com base na análise apresentada, a rivalidade entre concorrentes existentes no setor de plataformas digitais de aprendizagem é classificada como alta devido a presença de diversas empresas/organizações globais, no setor em pauta, na pressão por inovação tecnológica contínua, na guerra de preços e no baixo custo de troca para os usuários.

### 1.1.2. Análise SWOT (sprint 2)

Aplicando a análise SWOT, no ambiente interno destacam-se como pontos fortes a marca consolidada da IBM, somada à sua credibilidade institucional, a relevância dos conceitos relacionados à inteligência artificial ensinados no jogo e a jogabilidade imersiva baseada em puzzles educacionais. Como fraquezas, identificam-se as limitações técnicas da plataforma Phaser, o orçamento restrito a recursos gratuitos e a pouca experiência da equipe em design gráfico. No ambiente externo, observam-se oportunidades relacionadas à crescente demanda por educação imersiva, ao aprendizado em inteligência artificial e à inovação pedagógica, que podem favorecer a adoção de jogos educacionais como ferramenta de ensino. Essas tendências ampliam o potencial do jogo ao alinhar sua proposta de puzzles interativos de IA às novas formas de aprendizagem digital. Por fim, as ameaças incluem a alta competitividade do mercado de EdTech e a baixa fidelização de usuários em plataformas educacionais digitais.

### 1.1.3. Missão / Visão / Valores (sprint 2)

#### Missão:

Tornar o processo de aprendizado sobre IA mais efetivo e imersivo, assim melhorando a experiência dos usuários.

#### Visão:

Erradicar a desmotivação nos cursos online, construindo um futuro onde o aprendizado remoto seja sinônimo de dinamismo e integração. Aumentando o número de concluintes de cursos online de 10-15% para 20-25% em 1 ano.

#### Valores:

Aprendizagem interativa, uso responsável da Inteligência Artificial,dinamização do ensino e integração do usuário.

### 1.1.4. Proposta de Valor (sprint 4)

<div align="center">
  <img src="../documents/assets/img/Canva_proposta_de_valor.png" width="60%">
  <p><b>Fonte:</b> Elaborado pelos autores, 2026.</p>
</div>

#### A. Perfil do Cliente

Público-alvo: Estudantes universitários interessados em aprender inteligência artificial

a) Tarefas do cliente

 Os estudantes buscam aprender conceitos fundamentais de inteligência artificial, como machine learning, redes neurais e IA generativa, com foco no desenvolvimento de competências para o mercado de trabalho. Também desejam concluir cursos online, compreender conteúdos complexos com clareza e aplicar o conhecimento em projetos acadêmicos e profissionais.

b) Dores

 Os usuários enfrentam baixo engajamento em cursos online, especialmente assíncronos, devido ao excesso de teoria e à pouca interatividade. Isso dificulta a aplicação prática, gerando frustração e sensação de aprendizado superficial. Como consequência, há desmotivação e alta evasão.

c) Ganhos

 Os estudantes valorizam experiências mais interativas e aplicadas, que facilitem a compreensão de conteúdos complexos. Buscam maior engajamento, sensação de progresso, melhor retenção do conhecimento e contato com situações próximas ao mercado.

#### B. Mapa de Valor

a) Produtos e Serviços

 A solução é um jogo digital educacional voltado ao ensino de inteligência artificial, com módulos gamificados compostos por níveis, desafios e simulações práticas. Inspirado em iniciativas como o IBM SkillsBuild, o jogo combina narrativa, progressão e resolução de problemas reais.

b) Aliviadores de Dores

A solução substitui o modelo passivo por uma aprendizagem ativa, com desafios que exigem participação constante, aumentando o engajamento. Segundo Freeman et al. (2014), abordagens de aprendizagem ativa estão associadas a melhores resultados, pois envolvem o estudante de forma mais direta no processo.
 
 As simulações permitem aplicar os conceitos na prática, reduzindo a dificuldade de compreensão.

 O feedback imediato ajuda o usuário a entender erros e acertos rapidamente, diminuindo a frustração.
 
 A progressão em níveis cria metas claras, mantendo a motivação e reduzindo a evasão.

c) Criadores de Ganho

 A narrativa imersiva aumenta o envolvimento do usuário.
 
 A progressão por níveis e recompensas gera sensação contínua de evolução.
 
 Os desafios práticos reforçam a retenção ao conectar teoria e prática.
 
 Assim, a solução oferece uma experiência mais envolvente, prática e alinhada às demandas do mercado.


### 1.1.5. Descrição da Solução Desenvolvida (sprint 4)

A educação no Brasil ainda enfrenta desafios estruturais relacionados ao acesso, permanência e engajamento dos estudantes. Dados da PNAD Contínua: Educação (IBGE, 2023) indicam que, apesar do avanço no acesso ao ensino e às tecnologias digitais, a continuidade dos estudos permanece como um obstáculo relevante. Além disso, tanto em cursos tradicionais quanto no ensino online, observa-se a presença de metodologias predominantemente passivas, que limitam a participação ativa dos alunos e reduzem o engajamento ao longo do processo de aprendizagem. Esse cenário contribui para a desmotivação dos estudantes e para o aumento dos índices de evasão, evidenciando a necessidade de abordagens educacionais mais interativas e centradas no aluno.

Diante desse contexto, a solução proposta consiste no desenvolvimento do Climb.exe, um jogo digital educacional em 2D com estética pixel, voltado para estudantes universitários interessados em inteligência artificial. Inspirado em Pokémon fire red, Habbo Hotel,
Undertale e no curso SkillsBuild da IBM, o jogo tem como objetivo transformar conteúdos teóricos em experiências interativas e práticas, promovendo aprendizado ativo. A narrativa se passa em um ambiente corporativo, onde o jogador acompanha a evolução do personagem protagonista que inicia como estagiário e progride na carreira até cargos de liderança, aprendendo e enfrentando desafios sobre inteligência artificial e ética, incluindo situações que envolvem decisões sobre vieses e responsabilidade no uso ético da inteligência artificial.

A forma de uso do jogo baseia-se em progressão por níveis estruturados em módulos de aprendizagem. O jogador inicia com desafios introdutórios e, ao avançar, desbloqueia novas salas que simulam situações do ambiente corporativo. Durante a jornada, interage com personagens (NPCs) que apresentam problemas baseados em conceitos de IA, como classificação de dados, reconhecimento de padrões, tomada de decisão e identificação de vieses algorítmicos. As mecânicas envolvem resolução de puzzles e interação com o ambiente, sempre acompanhadas de feedback imediato, permitindo ao jogador compreender seus erros e acertos. A progressão é representada por um sistema de pontos de intelecto.

Além disso, a solução integra conceitos reais de inteligência artificial de forma aplicada, abordando temas como machine learning, sistemas de recomendação e ética no uso de dados. Essa abordagem conecta teoria e prática em um contexto próximo ao mercado de trabalho, tornando o aprendizado mais significativo e estimulando o pensamento crítico do jogador.

Como benefícios, o jogo proporciona ao usuário uma experiência de aprendizagem mais dinâmica, interativa e envolvente, contribuindo para maior absorção do conteúdo e redução da evasão. Para organizações e iniciativas educacionais, representa uma solução inovadora alinhada às demandas da transformação digital. Já para a sociedade, contribui para a democratização do conhecimento em inteligência artificial, ampliando o acesso a conteúdos relevantes e preparando indivíduos para lidar com tecnologias cada vez mais presentes no cotidiano.

### 1.1.6. Matriz de Riscos (sprint 4)

A Matriz de Riscos, também conhecida como Matriz de Probabilidade e Impacto, é uma ferramenta estratégica e visual indispensável para a gestão ágil de projetos. Seu principal objetivo é mapear, classificar e priorizar eventos incertos que possuam potencial para afetar o ciclo de desenvolvimento, permitindo à equipe substituir uma postura reativa por uma tomada de decisão proativa e planejada (PROJECT MANAGEMENT INSTITUTE, 2021).

A metodologia de análise estrutura-se no cruzamento de duas dimensões fundamentais. A primeira é a Probabilidade, que quantifica a chance de um evento se concretizar ao longo do projeto (classificada percentualmente de 10% a 90%). A segunda dimensão é o Impacto, que mede a severidade das consequências que esse evento traria para o escopo, prazo ou qualidade final (classificado de Muito Baixo a Muito Alto). O produto desses dois eixos determina a zona de criticidade do risco.

Uma gestão de riscos madura reconhece que as incertezas possuem naturezas distintas e atua em duas frentes:

#

<b>Ameaças:</b> Riscos com impacto negativo que podem comprometer a entrega. Para estes, elaboram-se planos de resposta focados na mitigação, prevenção ou transferência do problema.

<div align="center">
  <img src="../documents/assets/img/ameacas.png" alt="Matriz de Risco - Ameaças" width="60%" >
  <p><b>Fonte:</b> Elaborado pelos autores, 2026.</p>
</div>

<b>Conteúdo superficial ou incorreto.</b> Impacto: Alto Probabilidade: 70% Descrição: O jogo pode falhar em abordar os conceitos técnicos exigidos de forma profunda, não cumprindo o objetivo educacional dos cursos da IBM. Plano de Ação: Cruzar o roteiro narrativo e os desafios do jogo com a matriz de competências da IBM, validando o conteúdo frequentemente com o orientador pedagógico.

<b>Ausência de validação com usuários.</b> Impacto: Muito Alto Probabilidade: 70% Descrição: A falta de feedbacks externos e testes práticos com o público-alvo pode resultar em um produto final que não atende às expectativas pedagógicas e de usabilidade do projeto. Plano de Ação: Agendar sessões de Playtesting ao final de cada iteração, documentando as críticas em um backlog de melhorias de UX para a próxima Sprint.

<b>Complexidade na lógica dos puzzles.</b> Impacto: Alto Probabilidade: 50% Descrição: Dificuldade em programar mecânicas complexas que gerem bugs de progressão, travamentos ou falhas de estado dentro do motor PhaserJS. Plano de Ação: Criar uma arquitetura modular para os puzzles e realizar Code Reviews focados na lógica de estados antes da integração final no repositório.

<b>Curva de dificuldade inadequada.</b> Impacto: Alto Probabilidade: 30% Descrição: Puzzles muito fáceis ou excessivamente frustrantes podem quebrar o engajamento, levando o jogador a abandonar a experiência precocemente. Plano de Ação: Realizar testes de balanceamento contínuos e implementar um sistema de hints (dicas) progressivas no código para evitar o bloqueio permanente do jogador.

<b>Falhas na navegação entre cenas.</b> Impacto: Alto Probabilidade: 10% Descrição: Problemas de transição, vazamento de memória ou perda de dados ao mudar do mapa global para os mini-games e diálogos. Plano de Ação: Implementar um Gerenciador de Cenas (Scene Manager) centralizado no Phaser para controlar o transporte de dados, o estado global do jogo e a destruição correta de assets.

<b>Desalinhamento com a marca IBM.</b> Impacto: Muito Alto Probabilidade: 10% Descrição: A solução final pode não gerar o valor de negócio esperado ou não refletir a identidade visual e o tom de voz corporativo exigido pelo parceiro. Plano de Ação: Realizar reuniões de alinhamento estratégico com o PO (Product Owner) para garantir que a estética, a narrativa e a mensagem estejam em total conformidade com as diretrizes da empresa.

#

<b>Oportunidades:</b> Riscos com impacto positivo. Aqui, os planos de ação são desenhados para explorar, potencializar e garantir que essas vantagens competitivas (como aceleração do aprendizado ou reaproveitamento técnico) se concretizem.

<div align="center">
  <img src="../documents/assets/img/oportunidades.jpeg" alt="Matriz de Risco - Oportunidades" width="60%">
  <p><b>Fonte:</b> Elaborado pelos autores no Canva.com, 2026.</p>
</div>

<b>Expansão do jogo para outras áreas da IBM.</b> Impacto: Muito Alto Probabilidade: 30% Descrição: O jogo apresentar uma qualidade e eficácia tão altas que a parceira decida adotá-lo no onboarding ou treinamento de outros setores além do escopo inicial da Sprint. Plano de Ação: Desenvolver a narrativa e a arquitetura do jogo de forma modular, permitindo que os textos e desafios sejam facilmente substituídos para outras trilhas de aprendizado da empresa no futuro.

<b>Reaproveitamento de componentes no PhaserJS.</b> Impacto: Alto Probabilidade: 70% Descrição: A criação de uma base de código limpa permitir a reutilização rápida de componentes (como botões, caixas de diálogo e inventário) em futuros mini-games, acelerando drasticamente o desenvolvimento. Plano de Ação: Documentar o código no repositório e criar prefabs (classes reutilizáveis) no Phaser para facilitar o uso pelos demais desenvolvedores do grupo nas próximas Sprints.

<b>Aceleração da curva de aprendizado.</b> Impacto: Muito Alto Probabilidade: 50% Descrição: As mecânicas do jogo se provarem superiores aos métodos de ensino tradicionais, reduzindo significativamente o tempo que o usuário leva para absorver os conceitos técnicos da IBM. Plano de Ação: Coletar métricas de desempenho e tempo de conclusão via código durante os playtests para gerar um relatório de eficácia, comprovando matematicamente o valor educacional da solução ao parceiro.

<b>Alto índice de engajamento e replayabilidade.</b> Impacto: Alto Probabilidade: 50% Descrição: Os puzzles e a estética do jogo serem tão atrativos que os usuários sintam vontade de jogar novamente, mesmo após completarem o conteúdo obrigatório. Plano de Ação: Implementar um sistema simples de pontuação por tempo (Timer) ou sistema de estrelas ao final de cada puzzle para incentivar os jogadores a melhorarem suas próprias marcas.

<b>Validação orgânica acelerada de UX.</b> Impacto: Moderado Probabilidade: 70% Descrição: A interface ser tão intuitiva que gere aprovação quase imediata nas primeiras rodadas de teste, eliminando a necessidade de refações na interface gráfica. Plano de Ação: Compilar esses feedbacks positivos em um guia de estilos (Style Guide) definitivo, garantindo que as próximas telas desenvolvidas sigam exatamente o mesmo padrão já validado, economizando tempo do grupo.

#

Em suma, a elaboração desta Matriz de Riscos demonstra o compromisso da equipe com uma gestão proativa e estratégica do projeto. Ao mapear criticamente tanto as ameaças que exigem mitigação contínua quanto as oportunidades que merecem ser exploradas, estabelecemos uma base sólida para a tomada de decisão e priorização de tarefas nas próximas Sprints. A adoção rigorosa dos planos de ação descritos não apenas protege o escopo, o cronograma e a qualidade técnica do jogo, mas também assegura que a entrega final gere o máximo de valor educacional e estratégico para a IBM.

### 1.1.7. Objetivos, Metas e Indicadores (sprint 4)

#### 1. Objetivos Estratégicos

- Dinamizar o aprendizado de Inteligência Artificial: substituir abordagens passivas por experiências interativas baseadas na resolução de problemas, como classificação de dados e identificação de vieses algorítmicos dentro de uma narrativa gamificada. Esse tipo de abordagem tende a aumentar o engajamento do usuário, conforme discutido por Karl M. Kapp (2012).

- Aumentar a taxa de conclusão de cursos online: contribuir para a elevação da média de conclusão de cursos digitais de aproximadamente 10–15% para 20–25%, conforme estabelecido na visão do projeto.

- Promover o uso ético da Inteligência Artificial: desenvolver a capacidade crítica dos usuários em relação aos impactos sociais e riscos associados a sistemas inteligentes, alinhando-se às diretrizes de uso responsável propostas pela IBM.

- Fomentar a retenção de conhecimento: reforçar conceitos de Machine Learning por meio de prática contínua, feedback imediato e interação com NPCs, favorecendo a aprendizagem significativa, conforme apontado por Richard E. Mayer (2009).

#### 2. Metas SMART

- Taxa de conclusão: aumentar a taxa de conclusão dos módulos de IA de uma base estimada de 10–15% para pelo menos 20–25% entre usuários ativos no período de até 12 meses após o lançamento do MVP, em alinhamento com a visão estratégica do projeto.

- Progressão no sistema gamificado: garantir que no mínimo 60% dos usuários que iniciam no nível “Estagiário” alcancem o nível “Analista” em até 30 dias de uso, indicando engajamento com a narrativa e com os desafios propostos.

- Desempenho educacional: alcançar uma média de acertos de pelo menos 70% nos desafios relacionados a conceitos de IA e ética algorítmica durante a primeira fase do jogo.

- Retenção de usuários: manter uma taxa de retenção semanal (Weekly Retention Rate) de no mínimo 40% ao longo dos primeiros 6 meses de uso, reduzindo a evasão comum em cursos online tradicionais.

#### 3. Indicadores (KPIs)

- Taxa de Conclusão (%)
 
 Mede a proporção de usuários que finalizam os módulos do jogo, sendo o principal indicador de sucesso da solução.

- Taxa de Progressão de Cargo (%)
 
 Indica o percentual de jogadores que avançam entre os níveis (de “Estagiário” para níveis superiores), refletindo engajamento e continuidade na experiência.

- Média de Pontuação de Desempenho (MPD)
 
 Avalia o desempenho dos usuários com base na taxa de acerto nos desafios de IA propostos ao longo do jogo.

- Taxa de Abandono por Módulo (%)

 Identifica em quais etapas do conteúdo ocorre maior evasão, permitindo ajustes na dificuldade ou na abordagem pedagógica.

- Tempo Médio de Interação (minutos por sessão)
 
 Mede o tempo de permanência do usuário no jogo, indicando nível de engajamento com a experiência.

- Net Promoter Score (NPS)
 
 Avalia o nível de satisfação dos usuários e a probabilidade de recomendação da solução para outros estudantes.

## 1.2. Requisitos do Projeto (sprints 1 e 2)

Segundo Sommerville (2011), requisitos podem ser definidos como as descrições do que um sistema deve fazer, os serviços específicos que ele oferece e as restrições ao seu funcionamento.

Para o desenvolvimento do Climb.exe, documentar esses requisitos é indispensável para alinhar a execução técnica às expectativas da IBM. É essa base que garante que o jogo cumpra seu propósito pedagógico integrando os conceitos do IBM SkillsBuild, respeite as limitações de plataforma web e evite retrabalhos ao longo das sprints.

Essa seção cita e detalha as diretrizes que orientam o desenvolvimento do jogo, a fim de garantir sua eficiência.

| \#  | Requisito                                                                                                                                                                                                        |
| --- | ---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| 1   | A narrativa do jogo deve apresentar uma abordagem que não humanize a IA;                                                                                                                                         |
| 2   | O jogo deve apresentar uma experiência interativa e engajada sem o uso de quizzes e vídeos (ferramentas de cursos tradicionais);                                                                                 |
| 3   | Os puzzles e os mini-games devem ser inspirados nos conteúdos dos cursos AI Fundamentals: Foundations for Understanding AI, AI Literacy e Artificial Intelligence Fundamentals da IBM SkillsBuild;               |
| 4   | O jogo deve ser executado em navegadores web para garantir acessibilidade aos estudantes e integração com os cursos IBM SkillsBuild;                                                                             |
| 5   | O jogo não deve reter dados pessoais dos jogadores;                                                                                                                                                              |
| 6   | O jogo não deve conter logo da IBM;                                                                                                                                                                              |
| 7   | O jogo deve integrar conceitos técnicos dos cursos apresentados pelo IBM SkillsBuild dentro de mecânicas de puzzle, de modo que a resolução do desafio depende da compreensão do conteúdo - proposta de revisão; |
| 8   | A narrativa do jogo conterá dilemas éticos relacionados ao uso indevido da Inteligência Artificial (IA) pela empresa na qual o protagonista trabalha;                                                            |
| 9   | O controle do personagem será realizado usando as teclas WASD para navegação pelas fases;                                                                                                                        |
| 10  | O jogo deve apresentar, no mínimo, 3 fases, as quais representam os níveis de hierarquia do protagonista dentro do mundo corporativo, sendo elas: Estagiário, Efetivado e Diretor;                               |
| 11  | O jogador só poderá avançar para a próxima fase após a resolução correta de todos os puzzles técnicos da fase atual;                                                                                             |
| 12  | O jogo deve utilizar estética pixel art 16-bit como parte da identidade visual;                                                                                                                                  |
| 13  | Cada fase do jogo apresentará mais de um puzzle a ser realizado pelo jogador;                                                                                                                                    |
| 14  | Qualquer informação a ser dada sobre o enredo para o usuário será feita por meio de uma interação com NPC, com o objetivo de tornar o jogo mais interativo;                                                      |
| 15  | O acesso aos puzzles e minijogos com os conteúdos do IBM SkillsBuild deve ser acionado através do diálogo com os NPCs, atuando como o gatilho para a transição de cenas.                                         |

## 1.3. Público-alvo do Projeto (sprint 2)

O jogo tem como público principal jovens, com idade aproximada entre 17 e 23 anos, que estejam em fase de transição para a universidade ou nos primeiros períodos da formação acadêmica. No Brasil, jovens entre 15 e 29 anos representam mais de 47 milhões de pessoas, correspondendo a cerca de 23% da população, segundo dados do Instituto Brasileiro de Geografia e Estatística (IBGE). Trata-se de um público que já possui contato frequente com tecnologia e jogos digitais, especialmente aqueles que utilizam jogos como forma de entretenimento e aprendizado. O jogo é voltado para pessoas que possuem interesse em inteligência artificial, especialmente por meio dos cursos da IBM SkillsBuild.
Em relação ao perfil educacional, o projeto se direciona a estudantes do ensino médio técnico, graduação ou cursos profissionalizantes. A escolha desse público está diretamente relacionada ao tema do jogo, que aborda o uso de inteligência artificial em ambientes corporativos e situações comuns ao mercado de trabalho, como processos seletivos, tomada de decisão e progressão de carreira.
Dessa forma, o público-alvo definido é coerente com os objetivos do projeto, alinhando entretenimento, aprendizado e reflexão crítica sobre o papel da inteligência artificial no contexto profissional.

# <a name="c2"></a>2. Visão Geral do Jogo (sprint 2)

## 2.1. Objetivos do Jogo (sprint 2)

O objetivo central do Climb.exe é a ascensão profissional ética dentro da Nexus Corp. Para alcançar a vitória, o jogador deve atingir o objetivo lusório do jogo: chegar ao topo da hierarquia corporativa respeitando as regras e mecânicas estabelecidas pelo sistema.

Ao longo da jornada, o progresso do jogador depende do equilíbrio entre o aprendizado técnico sobre Inteligência Artificial e a investigação das práticas inadequadas da empresa. Dessa forma, a progressão não ocorre apenas pela exploração do mapa, mas pelo cumprimento das regras e desafios propostos pelo jogo.

Para progredir e alcançar o estado de vitória, o jogador deve realizar as seguintes ações:

- Interação com NPCs
  O jogador deve localizar e dialogar com personagens-chave, como a Secretária e os colegas de trabalho. Essas interações permitem desbloquear tarefas, receber orientações e obter informações importantes para a progressão da história.
- Resolução de Puzzles Técnicos
  O núcleo da jogabilidade está na resolução de puzzles baseados nos conteúdos da IBM SkillsBuild. O acerto desses desafios é obrigatório para liberar novos espaços do mapa e avançar para as próximas fases do jogo.
- Sistema de Pontos de Intelecto
  Ao resolver corretamente os puzzles técnicos, o personagem acumula “pontos de prestígio”. Esses pontos representam o desempenho profissional do jogador dentro da empresa e são utilizados como critério para a promoção de cargos.
  O jogador deve associar corretamente as condutas éticas e técnicas apresentadas nos puzzles. Respostas "Erradas" não pontuam, respostas "Rígidas" entregam apenas pontuação parcial (50%) e as "Corretas" pontuam 100%, exigindo precisão para um avanço eficiente.
- Condição de Vitória e Fim de Jogo
  - Visão Completa do Jogo: O objetivo final definitivo consiste em avançar na progressão até que o protagonista atinja o mesmo nível hierárquico do chefe do setor. A vitória sistêmica ocorre quando o jogador atinge a pontuação máxima exigida, destranca a sala final e inicia a interação decisiva onde denuncia as práticas antiéticas do superior para a suprema diretoria, finalizando a partida.
  - Escopo do MVP: Para a etapa atual de entrega, o objetivo lusório é validar o ciclo principal de jogabilidade (gameplay loop). A progressão exigida do jogador vai até a conquista do nível "Diretor de Governança e Ética". O jogador conclui a experiência do MVP ao atingir o limite de Pontos de Intelecto exigido para este cargo, destrancando a porta correspondente e provando a funcionalidade técnica da mecânica de subida de carreira.

  
## 2.2. Características do Jogo (sprint 2)

Esta seção define a identidade técnica e estrutural do Climb.exe. A definição do gênero, da plataforma e das referências é importante para delimitar o escopo do projeto e garantir que as decisões de design estejam alinhadas à experiência de usuário desejada.

### 2.2.1. Gênero do Jogo (sprint 2)

O Climb.exe é classificado como um RPG (Role-Playing Game) em perspectiva top-down, com foco educacional, caracterizando-se como um Serious Game.
O jogo utiliza elementos de simulação corporativa e aventura para conduzir o jogador por uma narrativa de ascensão profissional. A progressão ocorre por meio da resolução de puzzles de lógica e estratégia relacionados ao aprendizado de conceitos sobre Inteligência Artificial.

### 2.2.2. Plataforma do Jogo (sprint 2)

#### Dispositivo

O jogo pode ser acessado por computadores (desktop ou laptop), com interface otimizada para interação por meio de teclado e mouse.

#### Sistema/Navegadores

Plataforma Web, compatível com navegadores que suportam HTML5 e WebGL, como Google Chrome, Mozilla Firefox e Microsoft Edge.

### 2.2.3. Número de jogadores (sprint 2)

O jogo é Single Player (1 jogador).
A experiência foi projetada para focar na jornada individual de aprendizado, permitindo que o jogador explore no seu próprio ritmo os desafios técnicos e os dilemas éticos apresentados ao longo da narrativa.

### 2.2.4. Títulos semelhantes e inspirações (sprint 2)

- Pokémon Fire Red / Undertale: Servem como referência para a estética pixel art e para as mecânicas de movimentação e exploração em mapas no estilo top-down, desenvolvidos na ferramenta Tiled.
- Habbo Hotel: Inspirou o design dos ambientes corporativos, especialmente a organização de escritórios e salas de reunião em perspectiva isométrica/top-down, contribuindo para a ambientação do cenário empresarial do jogo.

### 2.2.5. Tempo estimado de jogo (sprint 5)

O MVP do jogo pode ser concluído em até 20 minutos passando por todas as fases e considerando que o jogador leia todas as instruções e diálogos com os NPC's atentamente.

O tempo estimado para o jogo inteiro, finalizado, é de cerca de 40 minutos a 1 (uma) hora, visto que a estrutura do projeto e sua narrativa conta com a possibilidade de implementação de novas fases, novas mecânicas de puzzles e mini-games detalhados. É possível aumentar a segmentação de cargos dentro da história, criar mais NPC's e diálogos para ampliar, inclusive, a complexidade do game.

# <a name="c3"></a>3. Game Design (sprints 2 e 3)

## 3.1. Enredo do Jogo (sprints 2 e 3)

A/O jovem protagonista ingressa na Nexus Corp, uma gigante da Inteligência Artificial, com o sonho de transformar o mundo através da tecnologia. No entanto, ela/e rapidamente percebe que a empresa prioriza o lucro e a velocidade acima da ética e da privacidade. Sob a mentoria de Leo, um desenvolvedor sênior que opera "sob o radar", ela/e aprende que a única forma de mudar o sistema é subindo na hierarquia. A trama foca na dualidade de entregar resultados impecáveis para agradar a gestão agressiva, enquanto implementa filtros éticos e proteções de dados de forma oculta, preparando o terreno para uma futura governança real.

<div align="center">
  <a href= "https://excalidraw.com/#room=dc2073d43484e93b1d67,dNZYqHssJGWO9WWAdj0omg"><img src="../documents/assets/img/enredo.png" alt = "Imagem da narrativa do jogo"></a>
  <p><b>Figura:</b> Narrativa completa realizada na plataforma Excalidraw</p>
</div>

### 3.1.1 Arco narrativo de contexto

O enredo do Climb.exe segue a jornada de uma/um jovem talentosa/o contratada/o como estagiária/o em uma grande e renomada empresa de tecnologia chamada Nexus Corp, famosa por suas inovações em Inteligência Artificial. O jogo utiliza a ascensão corporativa como metáfora para o domínio técnico do conteúdo sobre IA, enquanto resolve um dilema ético sobre o uso indevido de dados pela empresa.

### 3.1.2 Fases do Climb.exe

#### Fase 1: O Estagiário

Fundamentos: Introdução ao pipeline de IA, conceitos básicos (IA Preditiva vs Generativa) e hardware.

Dinâmica: A/O personagem conhece o ambiente e prova seu valor técnico resolvendo dúvidas básicas da equipe (Vitor, Luiz e Leo).

Conflito: O primeiro contato com a pressão de Luiz por velocidade versus o rigor técnico de Leo.

#### Fase 2: O Analista de Dados Júnior

Governança e Ética Prática: Tratamento de dados sensíveis (LGPD), limpeza de dados (pre-processing) e sabotagem ética.

Dinâmica: A personagem agora manipula dados reais do projeto do Shopping. A mecânica muda para o "Drag and Drop" de categorias (Sensível vs Comum).

Conflito: Luiz exige o processamento de dados privados sem filtros. A/O personagem deve aplicar a ética escondida/o sugerida por Leo: entregar o resultado rápido, mas com os dados protegidos nos logs.

#### Fase 3: Especialista em IA

Modelagem e Otimização: Ajuste de hiperparâmetros, viés (bias) em algoritmos e seleção de modelos para problemas reais.

#### Fase 4: Líder de Inovação em IA

Governança Estratégica: Decisões de alto nível sobre impacto social, transparência de modelos (XAI) e liderança de equipe.

### 3.1.3 Conflito

O conflito central de Climb.exe reside na tensão entre a integridade técnica e a ambição corporativa predatória. Diferente de um confronto direto, a/o protagonista vive um embate silencioso: para transformar a Nexus Corp, ela/e precisa se tornar indispensável para aqueles cujas práticas ela/e despreza.

O Dilema da Camuflagem: A/O protagonista enfrenta a pressão constante de Luiz e do Diretor, que exigem resultados rápidos através de "atalhos" antiéticos, como a negligência com a privacidade e o uso de dados brutos sem tratamento. O conflito surge da necessidade de fingir obediência enquanto utiliza seu conhecimento avançado para implementar proteções invisíveis nos sistemas.

O Risco da Descoberta: Cada "sabotagem ética" realizada é um risco duplo. Se o modelo perder performance, ela/e será demitida; se for descoberta/o protegendo os usuários contra as ordens expressas da gerência, será vista/o como uma traidora/traidor dos interesses da empresa.

A Escalada de Responsabilidade: Conforme sobe de cargo, o peso das escolhas aumenta. Se no início o conflito é sobre um simples log de rede, no topo ele se torna uma decisão sobre o impacto algorítmico na vida de milhares de pessoas. A/O protagonista luta para não perder sua essência enquanto joga o jogo político da Nexus Corp.

### 3.1.4 Resolução

A narrativa de Climb.exe atinge seu clímax quando a/o protagonista alcança o cargo de Diretora/Diretor de Inovação. Neste estágio, ela/e possui acesso total aos servidores centrais e às provas da negligência sistêmica da gestão anterior.

O Confronto Intelectual: O embate final é um confronto técnico e ético direto com o Diretor da empresa. A/O personagem utiliza seus "Pontos de Intelecto" — acumulados ao entregar resultados de alta performance ao longo das fases — para validar sua voz perante o conselho, enquanto o Diretor tenta desqualificar sua conduta.

A Prova de Fogo (Logs Ocultos): A/O protagonista revela que a eficiência dos modelos que levaram a empresa ao topo não veio da falta de ética, mas sim das camadas de proteção e otimização que ela/e implementou secretamente. Ela/e apresenta os registros protegidos nos puzzles anteriores como evidência de que a IA ética é tecnicamente mais estável e sustentável.

A Nova Nexus Corp: Caso o/a jogador/jogadora vença os desafios finais, a antiga gestão é removida e a/o protagonista assume a liderança para implementar um novo estatuto de transparência. O jogo termina com a transformação da cultura da empresa, provando que a IA é uma ferramenta poderosa que só atinge seu potencial pleno quando guiada por valores humanos corretos.

## 3.2. Personagens (sprints 2 e 3)

### 3.2.1. Controláveis

#### ESTAGIÁRIA A

O jogo apresenta uma estudante, uma jovem talentosa que está iniciando sua trajetória no mercado de trabalho como estagiária. A personagem encontra-se em fase de aprendizagem sobre Inteligência Artificial, funcionando como uma representação direta do estudante universitário que deseja compreender os fundamentos, aplicações e, principalmente, os impactos éticos do uso dessa tecnologia.
Ela é uma personagem controlável pelo jogador, permitindo uma experiência direta e imersiva. Sua movimentação ocorre por meio das teclas W, A, S e D, enquanto a tecla E é utilizada para interagir com outros personagens e com elementos do cenário ao longo de toda a progressão do jogo. Essas interações são fundamentais para o avanço narrativo e para o desenvolvimento do aprendizado proposto.
Quanto à sua personalidade, é uma mulher determinada, resiliente e inspiradora. Ela demonstra constante interesse em aprender com cada experiência vivenciada, sempre guiada por princípios éticos e pelo uso responsável da tecnologia. Seu objetivo central é mudar o sistema da empresa onde trabalha que possibilita o uso ético da IA. A cada promoção conquistada, a personagem ascende profissionalmente para, então, enfrentar o Diretor na fase final do jogo. Esse antagonista utiliza a Inteligência Artificial de maneira irresponsável e antiética, servindo como contraponto narrativo e pedagógico à postura da protagonista.
Visualmente, a estudante possui pele parda e cabelos roxos com dreads, características que reforçam sua identidade, diversidade e autenticidade dentro do universo do jogo, além de contribuir para a construção de uma personagem marcante e reconhecível.

<div align="center">
  <img src="../documents/assets/img/estagiaria.png" width="30%">
  <p><b>Fonte:</b> Feito pelos autores por meio de ferramentas Piskel, 2026</p>
</div>

<div align="center">
  <img src="../documents/assets/img/estagiariaSpriteSheet.png" width="35%">
  <p><b>Fonte:</b> Feito pelos autores por meio de ferramentas Piskel, 2026</p>
</div>

#### ESTAGIÁRIA B

Essa personagem mantém as mesmas funcionalidades e essência narrativa da protagonista anterior, funcionando então como uma skin alternativa. O objetivo é expandir a representatividade do jogo e oferecer ao jogador uma nova forma de identificação.

Fisicamente, a personagem apresenta cabelos curtos e castanhos e pele clara.

<div align="center">
  <img src="../documents/assets/sprites/female_skin_character.png" width="35%">
  <p><b>Fonte:</b> Feito pelos autores por meio de ferramentas Piskel, 2026</p>
</div>

<div align="center">
  <img src="../documents/assets/sprites/female_skin.png" width="35%">
  <p><b>Fonte:</b> Feito pelos autores por meio de ferramentas Piskel, 2026</p>
</div>

#### ESTAGIÁRIO A

Essa personagem mantém as mesmas funcionalidades e essência narrativa da protagonista anterior, funcionando então como uma skin alternativa, agora masculina.

<div align="center">
  <img src="../documents/assets/sprites/man_skin_character.png" width="35%">
  <p<b>Fonte:</b> Feito pelos autores por meio de ferramentas Piskel, 2026</p>
</div>

<div align="center">
  <img src="../documents/assets/sprites/male_skin_character1.png" width="35%">
  <p<b>Fonte:</b> Feito pelos autores por meio de ferramentas Piskel, 2026</p>
</div>

#### ESTAGIÁRIO B

Essa personagem também mantém as mesmas características da protagonista apresentada anteriormente. Também é uma skin masculina alternativa com cor de pele e cabelo diferentes.

<div align="center">
  <img src="../documents/assets/sprites/man2_skin_character.png" width="35%">
  <p<b>Fonte:</b> Feito pelos autores por meio de ferramentas Piskel, 2026</p>
</div>

<div align="center">
  <img src="../documents/assets/sprites/male_skin_character2.png" width="35%">
  <p<b>Fonte:</b> Feito pelos autores por meio de ferramentas Piskel, 2026</p>
</div>

### 3.2.2. Non-Playable Characters (NPC)

#### DIRETOR

Um homem branco de cabelos grisalhos, cuja vasta experiência em tecnologias corporativas mascara suas verdadeiras intenções. Embora projete uma imagem pública de profissionalismo e estrito alinhamento às diretrizes da empresa, ele opera, secretamente, um esquema de uso antiético e irresponsável de Inteligência Artificial para consolidar seu poder , obter vantagens pessoais ilícitas e alcançar o lucro máximo. Sua autoridade é exercida de forma impositiva, delegando ordens constantemente para ocultar seus rastros e manter o controle sobre a organização. No contexto do jogo, ele simboliza o risco sistêmico da tecnologia quando desprovida de supervisão ética, atuando como o obstáculo final que Maya deve desmascarar para restaurar a integridade da instituição.

<div align="center">
  <img src="../documents/assets/img/diretorSpriteSheet.png" width="35%">
  <p<b>Fonte:</b> Feito pelos autores por meio de ferramentas Piskel, 2026</p>
</div>


<div align="center">
  <img src="../documents/assets/img/diretor.png" width="35%">
  <p<b>Fonte:</b> Feito pelos autores por meio de ferramentas Piskel, 2026</p>
</div>

#### SECRETÁRIA

Uma mulher de meia-idade com cabelos escuros e pele clara que atua como peça fundamental na dinâmica diária do escritório. Como personagem coadjuvante, ela desempenha um papel informativo essencial, servindo como a ponte de comunicação entre a alta diretoria e a protagonista, além de transmitir as ordens do diretor.

<div align="center">
  <img src="../documents/assets/img/secretariaSpritSheet.png" width="35%">
  <p><b>Fonte:</b> Domínio gratuito e alterado pelos autores do grupo, 2026</p>
</div>

<div align="center">
  <img src="../documents/assets/img/secretaria.png" width="35%">
  <p<b>Fonte:</b> Domínio gratuito e alterado pelos autores do grupo, 2026</p>
</div>

#### COLEGA DE TRABALHO 1: LEO (MENTOR)

<div align="center">
  <img src="../documents/assets/sprites/mentor.png" width="35%">
  <p<b>Fonte:</b> Domínio gratuito e alterado pelos autores do grupo, 2026</p>
</div>

<div align="center">
<img src="../documents/assets/sprites/mentor_character.png" width="35%">
  <p<b>Fonte:</b> Domínio gratuito e alterado pelos autores do grupo, 2026</p>
</div>

Leonardo, o mentor, é um empregado da Nexus Corp e um desenvolvedor sênior muito experiente. Ele acredita que a IA (Inteligência artificial) só atinge sua máxima eficiência quando usada e construída sobre bases éticas sólidas. No entanto, esse pensamento tende a incomodar o chefe/supervisior, que pensa de forma contrária e cria atritos com Leonardo.

Na dinâmica do jogo, esse desenvolver atua como mentor do(a) estagiário(a) sendo responsável por contar sobre os princípios éticos e passas desafios técnicos para ele(a).

Narrativamente, ele é fundamental para validar ao jogador que é perfeitamente possível ser um profissional de ponta sem cruzar linhas morais, servindo como o principal aliado e suporte intelectual da protagonista até o final da história.

#### COLEGA DE TRABALHO 2: Vitor

<div align="center">
  <img src="../documents/assets/sprites/vitor.png" width="35%">
  <p<b>Fonte:</b> Domínio gratuito e alterado pelos autores do grupo, 2026</p>
</div>

<div align="center">
  <img src="../documents/assets/sprites/vitor_character.png" width="35%">
  <p<b>Fonte:</b> Domínio gratuito e alterado pelos autores do grupo, 2026</p>
</div>

Vitor é um colega de equipe bem-intencionado que sabe perfeitamente que as ordens do chefe são erradas, mas escolhe o silêncio por ter medo de perder seu emprego.

Na mecânica do jogo, Vitor também entrega puzzles ao(a) estagiário(a) envolvendo temas sobre IA, deixando transparecer sua angústia pessoal.

Ele tem o papel crucial de humanizar a história, mostrando que as práticas abusivas de uma empresa muitas vezes se sustentam na vulnerabilidade de funcionários comuns. Porém, a situação desse personagem serve como motivador narrativo para a protagonista mudar o sistema.

#### COLEGA DE TRABALHO 3: Luiz

<div align="center">
  <img src="../documents/assets/sprites/luiz.png" width="35%">
  <p<b>Fonte:</b> Domínio gratuito e alterado pelos autores do grupo, 2026</p>
</div>

<div align="center">
  <img src="../documents/assets/sprites/luiz_character.png" width="35%">
  <p<b>Fonte:</b> Domínio gratuito e alterado pelos autores do grupo, 2026</p>
</div>

Luiz é um colega de trabalho que tem plena ciência das práticas antiéticas do Chefe e, pior do que isso, as apoia e justifica abertamente. Assim como seu superior, ele enxerga a ética como um obstáculo para o sucesso da empresa e gosta de espalhar fofocas pelo setor.

Durante o jogo, esse personagem também aplica puzzles sobre IA para a protagonista, pedindo que os realize de forma antiética, mas cabe ao usuário tomar as dicas de seu mentor para realizá-los da forma correta a fim de pontuar no jogo.

### 3.2.3. Diversidade e Representatividade dos Personagens

A ideia do elenco do jogo é representar de verdade a população brasileira, o que é fundamental para o nosso público-alvo se identificar e para o jogo passar uma mensagem de inclusão. O projeto começou com uma protagonista só, mas decidimos evoluir para quatro opções de personagens jogáveis. Isso foi uma escolha estratégica para que o jogador tenha mais opções de identificação e para nós conseguirmos mostrar diferentes perfis dentro do universo do game. 

No visual, focamos em variar tons de pele, tipos de cabelo (como os dreads, que trazem essa pegada cultural e étnica) e o estilo das roupas. Essa pluralidade não é por acaso: ela reflete o Brasil. 

Segundo o Censo 2022 do IBGE, 55,5% dos brasileiros são pretos ou pardos. Além disso, a Pesquisa Game Brasil (2024) mostra que esse grupo é a maioria entre quem joga no país, então faz todo sentido o jogo espelhar essa realidade. O que esperamos com esses personagens é fortalecer o protagonismo de mulheres e grupos minoritários na tecnologia. Queremos que o jogador reflita sobre ética e responsabilidade no uso da IA ao ver que esses espaços também pertencem a essas pessoas, e durante as missões de treinamento de algoritmos, o jogador interage com NPCs de várias aparências e origens.

## 3.3. Mundo do jogo (sprints 2 e 3)

### 3.3.1. Locações Principais e/ou Mapas (sprints 2 e 3)

A ambientação do jogo ocorre em um único mapa: o prédio da empresa onde a protagonista inicia sua jornada profissional. O espaço foi projetado para permitir livre movimentação, incentivando a exploração como elemento central da experiência. Ao percorrer o ambiente, o jogador deve localizar NPCs distribuídos estrategicamente pelo mapa, que fornecem informações relevantes para o desenvolvimento da narrativa ou ativam desafios e puzzles essenciais para a progressão da história.

A progressão do jogo está diretamente ligada ao avanço de cargo/nível da protagonista. Conforme o jogador evolui, novas áreas do prédio são desbloqueadas por meio de portas automáticas localizadas nas entradas de cada setor. Essas portas permanecem trancadas nos níveis iniciais e são liberadas automaticamente quando o jogador atinge determinados marcos de progressão, reforçando a sensação de crescimento profissional e expansão de responsabilidades dentro da empresa.

No primeiro nível, estão acessíveis apenas o salão de entrada, o hall principal e a secretaria. O salão de entrada e o hall principal funcionam como espaços introdutórios, sem interações narrativas significativas. Seu objetivo é ambientar o jogador, apresentar a estética e o clima corporativo do jogo e permitir que ele se familiarize com os controles, movimentação e mecânicas básicas.

A secretaria, por outro lado, desempenha papel fundamental na estrutura inicial do jogo. É nesse espaço que se encontra o NPC da secretária, responsável por introduzir o primeiro puzzle, fornecer explicações iniciais sobre o funcionamento do ambiente corporativo e orientar o jogador quanto aos seus primeiros objetivos. Esse momento estabelece o tom narrativo e a dinâmica de desafios que se repetirão ao longo da experiência.

Além dessas áreas, o mapa já conta com outros ambientes planejados, como a sala de computadores, a sala de reunião e a sala do chefe. Embora esses espaços ainda estejam com suas interações em desenvolvimento, eles foram concebidos para expandir tanto a narrativa quanto a complexidade dos desafios, oferecendo novas mecânicas, diálogos e situações à medida que o jogador progride.

Dessa forma, o prédio não é apenas um cenário, mas um elemento ativo da narrativa, refletindo a evolução da protagonista dentro da empresa e estruturando a progressão do jogo por meio da exploração, interação e desbloqueio gradual de áreas.

### 3.3.2. Navegação pelo mundo (sprints 2 e 3)

Os personagens são apresentados em terceira pessoa, com a câmera posicionada em perspectiva superior ortográfica (top-down), proporcionando ao jogador uma visão ampla e estratégica do ambiente. Esse enquadramento favorece a exploração do mapa, a identificação de NPCs e a leitura espacial dos diferentes setores do prédio.

O mapa é aberto e permite livre movimentação em oito direções, cima, baixo, esquerda, direita e suas combinações diagonais, garantindo fluidez nos deslocamentos e maior sensação de controle. Essa liberdade reforça a proposta exploratória do jogo, incentivando o jogador a circular pelos ambientes em busca de interações, pistas e desafios.

Apesar da liberdade de movimentação, a progressão narrativa é estruturada por meio de áreas específicas do mapa que correspondem a novos níveis (ou cargos) da protagonista. Cada uma dessas áreas permanece inicialmente bloqueada por uma porta automática. O desbloqueio ocorre somente após o cumprimento dos objetivos e desafios dados pelos NPCs (funcionários da empresa) do nível anterior, garantindo uma progressão organizada e coerente com a evolução da personagem dentro da empresa.

Uma vez que os requisitos são atendidos, a porta é liberada e se abre automaticamente quando o jogador se aproxima, criando uma transição fluida entre as fases e simbolizando o avanço profissional da protagonista.

### 3.3.3. Condições climáticas e temporais (sprints 2 e 3)

O jogo não tem condições climáticas ou temporais, pois não possui céu e nem temporizadores em seu mapa e desafios.

### 3.3.4. Concept Art (sprint 2)

<div align="center">
  <img src="./assets/img/tutorial.png">
  <p><b>Figura 1:</b> Mapa completo do jogo feito no Tiled</p>
</div>

<div align="center">
  <img src="./assets/sprites/door.png">
  <p><b>Figura 2:</b> spritesheet das portas automáticas que separam as área/fases</p>
</div>

<div align="center">
  <img src="./assets/img/estagiaria.png" width="20%">
  <img src="./assets/sprites/female_skin_character.png" width="20%">
  <img src="./assets/sprites/man_skin_character.png" width="20%">
  <img src="./assets/sprites/man2_skin_character.png" width="20%">
  <p><b>Figura 3:</b> Personagens acima - Feminina B, Feminina A, Masculina A, Masculina B</p>
</div>

<div align="center">
  <img src="./assets/img/secretariaSpritSheet.png" width="20%">
  <img src="./assets/img/diretorSpriteSheet.png" width="20%">
  <img src="./assets/sprites/vitor.png" width="20%">
  <img src="./assets/sprites/luiz.png" width="20%">
  <p><b>Figura 4:</b> Spritesheets acima - secretária, diretor (boss), Vitor e Luiz</p>
</div>

<div align="center">
  <img src="./assets/mapas/tutorial/!modern-edits-doors.png">
  <p><b>Figura 5:</b> tileset de portas modernas</p>
</div>

<div align="center">
  <img src="./assets/mapas/tutorial/INTERIOR MODERNO A2.png">
  <p><b>Figura 6:</b> tileset para construção de interior moderno</p>
</div>

<div align="center">
  <img src="./assets/mapas/tutorial/INTERIOR MODERNO A4.png">
  <p><b>Figura 7:</b> tileset para construção de interior moderno</p>
</div>

<div align="center">
  <img src="./assets/mapas/tutorial/INTERIOR MODERNO A5.png">
  <p><b>Figura 8:</b> tileset para construção de interior moderno</p>
</div>

<div align="center">
  <img src="./assets/mapas/tutorial/INTERIOR MODERNO B.png">
  <p><b>Figura 9:</b> tileset para construção de interior moderno</p>
</div>

<div align="center">
  <img src="./assets/mapas/tutorial/INTERIOR MODERNO C.png">
  <p><b>Figura 10:</b> tileset para construção de interior moderno</p>
</div>

<div align="center">
  <img src="./assets/mapas/tutorial/Interiors_free_32x32.png">
  <p><b>Figura 11:</b> tileset para construção de interior</p>
</div>

<div align="center">
  <img src="./assets/mapas/tutorial/modern-edits-a2.png">
  <p><b>Figura 12:</b> tileset para construção de interior</p>
</div>

<div align="center">
  <img src="./assets/mapas/tutorial/modern-edits-a4.png">
  <p><b>Figura 13:</b> tileset para construção de interior</p>
</div>

<div align="center">
  <img src="./assets/mapas/tutorial/modern-edits-a5.png">
  <p><b>Figura 14:</b> tileset para construção de interior</p>
</div>

<div align="center">
  <img src="./assets/mapas/tutorial/modern-edits-b.png">
  <p><b>Figura 15:</b> tileset para construção de interior</p>
</div>

<div align="center">
  <img src="./assets/mapas/tutorial/officetiles.png">
  <p><b>Figura 16:</b> tileset para construção de escritório</p>
</div>

### 3.3.5. Trilha sonora (sprint 4)

Decidimos criar nossa própria trilha sonora para o jogo, haja vista que possuimos membros com conhecimentos musicais integrando o projeto. Utilizamos de instrumentos reais (guitarra e teclado) unidos a uma interface de som (reaper) para a produção dos temas que compõem o jogo.
No tema inicial, optamos por uma música inspiradora e animada, trazendo emoção e curiosidade para o jogador iniciar sua jornada. Ao longo da sua vida pelo escritório, o jogo contará com uma música mais calma e lenta, a fim de trazer uma experiência relaxante ao usuário. Já no tema dos puzzles, a música seguirá uma progressão mais rápida e tensa, para gerar picos de emoção ao longo da resolução dos puzzles
| \# | titulo | ocorrência | autoria |
| --- | ------------ | -------------- | ------- |
| 1 | Tema inicial | tela de início | própria |
| 2 | Tema do jogo | escritório | própria |
| 3 | Tema Puzzles | tela do puzzle | própria |


### 3.3.6 Efeitos sonoros (Sprint 4)

Além dos temas musicais que compõem o nosso jogo, adicionamos também uma gama de efeitos sonoros, a fim de gerar interatividade e melhorar a experiência do usuário. 
Foi adicionado os efeitos de feedback dos puzzles, que será emitido um efeito sonoro alegre, caso o jogador acerte o desafio e um efeito triste, para simbolizar o erro do jogador. Além disso, foi implementado sons diegéticos para trabalhar na ambientação do local, como o som de portas abrindo, som de falas e um som de interação dos personagens.

| título | ocorrência | autoria | arquivo |
| :--- | :--- | :--- | :--- |
| Feedback Parcial | acerto incompleto | Pixabay | `half_right_feedback.mp3` |
| Feedback Positivo | acerto de grande importância | Pixabay | `large_positive_feedback.mp3` |
| Feedback Negativo | erro do jogador | Pixabay | `negative_feedback.mp3` |
| Porta Eletrônica | abrindo porta | The Sounds Resource | `snd_elecdoor_open.wav` |
| Interação | Início da interação com NPC | The Sounds Resource | `snd_select.wav` |
| Som fala NPC | diálogo com NPC | The Sounds Resource | `snd_txtal.wav` |
| Digitação (Geral) | efeito de teclado | ElevenLabs | `typing.mp3` |
| Digitação Var. 1 | efeito de teclado (variação) | ElevenLabs | `typing1.mp3` |
| Digitação Var. 2 | efeito de teclado (variação) | ElevenLabs | `typing2.mp3` |
| Digitação Var. 3 | efeito de teclado (variação) | ElevenLabs | `typing3.mp3` |
| Digitação Var. 4 | efeito de teclado (variação) | ElevenLabs | `typing4.mp3` |
| Som do easter egg | Som do Easter Egg Michael Jackson | Youtube | `hehe.mp3` |

## 3.4. Inventário e Bestiário (sprint 3)

### 3.4.1. Inventário

O nosso jogo não possui inventário.

### 3.4.2. Bestiário

Não teremos bestiário no nosso jogo.

## 3.5. Gameflow (Diagrama de cenas) (sprint 2)

O diagrama de cenas é uma representação visual que mapeia a arquitetura de navegação do jogo, demonstrando como o usuário transita entre os diferentes estados da aplicação. Ele é fundamental para o desenvolvimento pois define o fluxo e a estrutura das cenas, bem como o acontecimento de cada uma delas de forma temporal, sequencial e lógica.

<div align="center">
  <img src="./assets/img/diagrama_cenas.png" width="90%">
  <p><b>Fonte:</b> Feito pelos autores por meio do site Lucid Chart, 2026</p>
</div>

Para visualizar o diagrama com de forma mais detalhada, acesse o link [aqui](https://lucid.app/lucidchart/8d5deece-d7e1-4b22-a6fd-09ab7de8a375/edit?viewport_loc=-5481%2C-1335%2C8618%2C4652%2C0_0&invitationId=inv_7d986d7b-326e-45cd-a550-111bc236d059).

## 3.6. Regras do jogo (sprint 3)

### 3.6.1. Preparação para o jogo

O Climb.exe foi desenhado para interagir com o conteúdo dos cursos de Inteligência Artificial do IBM SkillsBuild, funcionando com um duplo propósito: aprender e revisar.

Para garantir a fluidez da experiência e evitar que o jogador precise pausar a partida para ler textos externos, a preparação funciona da seguinte maneira:

- Para novos alunos (Ferramenta de aprendizado): Não é obrigatório realizar o curso antes de dar o "Start". O jogador pode iniciar a partida e aprender os conceitos na prática. Se errar, o próprio feedback do jogo atuará como professor. Ao final do jogo, ele será direcionado aos módulos da IBM para aprofundar o que aprendeu.

- Para alunos veteranos (Ferramenta de revisão): Para quem já realizou os cursos da IBM previamente, o jogo atua como uma ferramenta de teste e fixação de aprendizados. O jogador testará sua memória resolvendo os desafios corporativos sem consultar os estudos originais, visando a pontuação máxima.

### 3.6.2. Regras

Para completar o jogo e transformar a cultura do setor, o/a jogador/jogadora deve avançar na narrativa resolvendo puzzles baseados nos conceitos de IA, por meio de interações com os NPCs. O sistema obedece às seguintes regras:

- Sistema de Pontuação (Pontos de Intelecto):

    - Acerto 100% correto: Recompensa de 10 pontos.

    - Acerto parcialmente correto: Recompensa de 5 pontos.

    - Erro: 0 pontos. Puzzles errados podem ser refeitos para permitir o avanço do jogador, porém não concederão recompensas extras (pontos) ao acertá-los na nova tentativa.

- Progressão de Cargos: Para evoluir na empresa e desbloquear novas fases, o jogador deve acumular os pontos de intelecto. A cada 55 pontos, o personagem avança para o próximo nível hierárquico, seguindo a ordem:

    1. Estagiário(a)

    2. Analista de Dados Júnior

    3. Especialista em IA Aplicada

    4. Diretor(a) de Governança e Ética

- Condição de Vitória: Ao se tornar Diretor(a), o/a jogador/jogadora adquire autoridade para aplicar os conhecimentos acumulados, corrigindo práticas injustas, filtrando vieses e orientando o uso responsável da IA. A jornada é concluída ao desbancar o chefe do setor em uma "batalha final" (mecânica a ser definida para a versão final), promovendo a consciência social no ambiente.

## 3.7. Mecânicas do jogo (sprint 3)

As interações do usuário com o sistema estão categorizadas abaixo para facilitar a compreensão dos controles e da jogabilidade.

#### Interface e Menus

- Botão Esquerdo do Mouse: Utilizado para selecionar “START” e “OPTIONS”, silenciar áudio/música (botões "SOUND" e "MUSIC") e interagir com botões de retorno (voltar/resume);

- Tecla ESC: Abre o menu principal (para tornar possível o acesso aos ajustes de sons e música pelo usuário), pausa o jogo e pode ser utilizado para fechar os puzzles (feature que facilita a saída do usuário dos puzzles, caso entre em algum mini-game de forma repetida).

#### Movimentação e diálogos

- Teclas W, A, S, D e as setinhas: Responsáveis pela movimentação do personagem pelo mapa (para cima, esquerda, baixo e direita);

- Tecla E: Utilizada para interagir com os NPCs ao se aproximar deles;

- Tecla ENTER (ou mouse): Utilizada para avançar ou pular os diálogos nas caixas de texto.

#### Resolução de Puzzles (por fase)

- Fases 1: Utiliza-se a mecânica de Drag and Drop (arrastar e soltare). O jogador deve clicar, segurar e arrastar os cards de opção até a caixa de resposta;

- Fase 2: Também utiliza a mecânica de Drag and Drop, mas há duas caixas de respostas onde o usuário deve alocar os cards de acordo com o tipo;

- Fase 3: Funciona como um minigame de coleta. O jogador utiliza a tecla Q para mover os recursos que caem do topo para a esquerda, e a tecla E para movê-los para a direita. É possível acelerar a queda das caixas (recursos) com a tecla ESPAÇO;

- Fase 4 (Batalha Final): O MVP contempla uma interação com o supervisor (chefe) como finalização do jogo. A ideia pensada para ser implementada nas próximas versões possuirá mecânicas diferentes, como confrontos argumentativos envolvendo questões éticas do uso da IA.

## 3.8. Implementação Matemática de Animação/Movimento (sprint 4)

A função renderPosition() é responsável pela animação do personagem principal no início do jogo. Essa função implementa um lançamento horizontal composto por um deslocamento horizontal uniforme e aceleração vertical constante. Durante a animação, o personagem se desloca durante aproximadamente 0,71 segundos da posição inicial (645,1700) até atingir a coordenada (784, 1900)

Código da animação:
```javascript
 
        constructor() {
    super({
      key: "World",
      backgroundColor: "#000000",
    });
        // resto do código…
        this.animating = true;   
        this.velocity = 0;       
        this.acceleration = 800; 
        this.velocityX = 200
        this.animationTime = 0;  
        this.initialY = 1700;    
        this.initialVy = 0;
        // resto do código…
    }
	

// resto do código…

renderPosition() {
    const dt = this.game.loop.delta / 1000;
    this.animationTime += dt;
    this.velocity = this.initialVy + this.acceleration * this.animationTime;
    const newX = this.player.x + this.velocityX * dt;

    const newY =
        this.initialY +
        this.initialVy * this.animationTime +
        0.5 * this.acceleration * (this.animationTime * this.animationTime);
    
    if (newY >= 1900) {
        this.player.setPosition(newX, newY);
        this.velocity = 0;
        this.velocityX = 0;
        this.animating = false;
        return;
    }
	
        console.log("MU vx:", this.velocityX, "x:", newX);
        console.log("MUV a:", this.acceleration, "vy:", this.velocity, "y:", newY);

    this.player.setPosition(newX, newY);
}

    update()
    //resto do código...


     if (this.animating) {
            this.renderPosition();
            return;
        }


    //resto do código...
```

### 3.8.1. Atributos utilizados 

No constructor da cena são definidos :

```javascript	   
        this.animating = true;   
        this.velocity = 0;       
        this.acceleration = 800; 
        this.velocityX = 200
        this.animationTime = 0;  
        this.initialY = 1700;    
        this.initialVy = 0; 
```
Cada um dos atributos representa uma função específica que possibilita a aplicação do lançamento horizontal

 
- this.animating : Flag, variável booleana que controla a ativação da animação
 
- this.velocity : Velocidade vertical atual do personagem, em pixels por segundo 
 
- this.acceleration (a = 800): Aceleração vertical constante, em pixels por segundo
 
- this.velocityX (VoX = 200): Velocidade horizontal constante, em pixels por segundo
 
- this.animationTime : Tempo total desde o início da animação, em milissegundos
 
- this.initialY :(Yo = 1700) Posição Inicial Y do personagem, em pixels

- this.initialVy :(VoY= 0) Velocidade vertical inicial do personagem, em pixels por segundo

### 3.8.2. Funções matemáticas do movimento 
```
Vx = dX / dT
X(T) = Xi + Vx * T
a = 2dY/ T* T
Vy(T) = aY * T
Y(T) = Yo + aY * T * T * ½
```
Movimento uniforme no eixo X: 
```
Vx = dX / dT
X(T) = Xi + Vx * T
```
Movimento uniformemente variado no eixo Y:
```
a = 2dY/ T* T
Vy(T) = aY * T
Y(T) = Yo + aY * T * T * ½ 
```

### 3.8.3. Cálculo do intervalo de tempo

Para aplicar a animação é preciso calcular o tempo entre um frame em outro:

```javascript
const dt = this.game.loop.delta / 1000;
```

A constante dt (deltaT) representa a variação de tempo em segundos, .delta  é o tempo do último frame em milissegundos, para realizar a conversão basta dividir esse valor por 1000, e  'this.animationTime += dt' representa o tempo acumulado. Durante a execução do programa. 
o tempo é acumulado a cada frame pela equação:

'Tacumulado = Tacumulado + dt', onde dt  é o intervalo de tempo entre frames.

O tempo total da animação é determinado pelo movimento uniformemente variado no eixo vertical. Utilizando a equação do MUV: ( Y(T) = Yo + aY * T * T * ½  )

```
Substituindo os valores:
1900 = 1700 + ½ * 800 * T * T
200 = 400 * T * T

T * T = 0,5
	
T=~ 0,71 
```
Portanto, o tempo total da animação é T= 0,71s.

### 3.8.4. Atualização da velocidade vertical atual

A velocidade vertical atual é atualizada por meio da seguinte linha:

```javascript
this.velocity = this.initialVy + this.acceleration * this.animationTime;
```
Essa equação corresponde a ( Vy(T) = aY * T ) => fórmula da velocidade de um corpo com aceleração constante. Dessa maneira, a velocidade vertical atual é calculada em qualquer instante. Com isso a velocidade vertical é atualizada e é mantida a coerência com o movimento

### 3.8.5. Atualização da posição do personagem

Após calcular a velocidade a função calcula a nova posição do personagem por meio das seguintes linhas:
```javascript
    
    const newX = this.player.x + this.velocityX * dt;

    const newY =
        this.initialY +
        this.initialVy * this.animationTime +
        0.5 * this.acceleration * (this.animationTime * this.animationTime);
```
'Const newX' representa a posição X do personagem, calculada utilizando como princípio a fórmula ( X(T) = Xi + Vx * T ) e const newY representa a posição Y do personagem, calculada utilizando como princípio a fórmula (S = So + Vo * T + a * t * t * ½). Com isso, newX descreve um movimento uniforme, já que o personagem se desloca no eixo horizontal de forma constante e newY  descreve um movimento uniformemente variado, já que o personagem desloca no eixo vertical de forma acelerada

### 3.8.6. Condição de parada da animação

A animação é encerrada quando a coordenada Y é maior ou igual a 1900:

```javascript
if (newY >= 1900) {
        this.player.setPosition(newX, newY);
        this.velocity = 0;
        this.velocityX = 0;
        this.animating = false;
        return;
    }
```
Quando essa condição é verdadeira, o personagem é fixado em sua posição, a velocidade vertical é definida como 0, a velocidade horizontal é definida como 0, a flag this.animating é definida como false, e o return  faz a função retornar.

Além disso, durante a animação, 'console.log("MU vx:", this.velocityX, "x:", newX)' e 'console.log("MUV a:", this.acceleration, "vy:", this.velocity, "y:", newY)'  fazem com que durante cada frame, o programa imprima no console os valores de posição e velocidade no eixo X, e aceleração, velocidade e posição no eixo Y, permitindo a verificação e validação do modelo matemático.

Por fim,  'this.player.setPosition(newX, newY)'  faz com que o player seja movido para a posição final calculada (784, 1900).

### 3.8.7. Atualização no método update()

No update()  a animação é controlada pela condicional:
```javascript
     if (this.animating) {
            this.renderPosition();
            return;
        }
```
Essa condicional verifica se a flag 'this.animating' é true, caso essa verificação seja de fato verdadeira, o método renderPosition() é chamado e a condição é retornada, assim garantindo que ela não continue sendo verificada

### 3.8.8. Conclusão 

A função 'renderPosition()' implementa a movimentação do personagem com base em princípios matemáticos da cinemática. O movimento horizontal é uniforme, enquanto o movimento vertical é uniformemente variado, descrito pela fórmula (Y(T) = Yo + aY * T * T * ½ ) Dessa forma, a animação simula um lançamento horizontal, no qual o personagem se desloca para a direita com velocidade constante e simultaneamente sofre aceleração vertical até atingir a posição final definida no cenário. 

LINK PARA O ARQUIVO JS: 
https://git.inteli.edu.br/graduacao/2026-1a/t29/g05/-/blob/main/src/js/scenes/world.js?ref_type=heads LINHA : 386(renderPosition()) ; 380(condicional no update())

# <a name="c4"></a>4. Desenvolvimento do Jogo

## 4.1. Desenvolvimento preliminar do jogo (sprint 1)

A primeira versão do jogo conta com um tutorial que apresenta a jogabilidade e os comandos básicos (teclas WASD) para que o usuário compreenda a mecânica de interação do sistema. Desenvolvemos o background, utilizando estética de 16 bits, um cenário de escritório, além da tela inicial com o logo do produto.

Ademais, foram integrados no jogo o personagem principal, o antagonista (chefe/vilão) e NPC’s que compõem o ecossistema corporativo e a narrativa especificada a seguir.

No início do jogo, nosso protagonista começará no escritório de uma empresa de inteligência artificial, onde ele será contratado como estagiário e dará início à sua jornada corporativa. Ao longo das fases, o jogador descobre práticas antiéticas na empresa e busca aprender conceitos de IA (baseados nos cursos IBM SkillsBuild: AI Fundamentals: Foundations for Understanding AI, AI Literacy e Artificial Intelligence Fundamentals) para subir de cargo e corrigi-las.

Em termos de código, entregamos a tela de título, a qual apresenta o nome e o botão de start com uma transição para o sistema. Nessa parte, criamos um contêiner HTML que some ao clicar no botão de start do jogo. A ideia foi criar uma interface inicial mais leve antes de carregar o jogo.

`const startContainer = document.querySelector('#start-container');
const startButton = document.querySelector("#start-button");
let play = false;
startButton.addEventListener('click', ()=>{
    startContainer.style.display = 'none';
    play = true;
})`

Além disso, implementamos a configuração inicial do game e o gerenciamento das cenas baseada em tilemap feita pelo software Tiled, a fim de facilitar a criação das fases planejadas do jogo.

`this.load.tilemapTiledJSON('tutorial', './public/assets/mapas/tutorial/tutorial.json')`

Desenvolvemos também a arquitetura dos mapas, as spritesheets do personagem principal e do chefe, com a movimentação do player (protagonista/estagiário), o movimento de colisão nos obstáculos do cenário e um prompt de interação com NPC.

Dificuldades: Tivemos dificuldades na implementação do código da primeira versão do jogo, programação do background, realização do spritesheet e na adaptação ao framework Phaser. Além disso, a criação do design como o desenvolvimento dos personagens e do logo em plataformas como Piskel e Pixilart, foi difícil e exigiu resiliência para manter a consistência da densidade de pixels.

Para os próximos passos, planejamos criar o roteiro detalhado, desenvolver a mecânica dos puzzles da primeira fase e aprimorar a comunicação e interação com NPC’s.

## 4.2. Desenvolvimento básico do jogo (sprint 2)

O desenvolvimento nesta segunda sprint teve como objetivo transformar o enredo do jogo em um protótipo mais interativo focando na Fase 1: o estagiário.

As implementações a seguir detalham como a lógica de programação foi utilizada para criar um sistema de diálogo personalizado, integração do mapa com novos elementos, as mecânicas de ambiente que respondem às ações do usuário e do primeiro puzzle a ser feito pelo usuário.

### 4.2.1. Desenvolvimento narrativo: entrevista com a secretária

Nesta etapa, aprimoramos inicialmente a identidade visual da empresa, com a alteração de alguns elementos de design do nosso mapa como as cores, objetos, etc, além de adicionar um novo espaço que faz parte do nosso enredo: a secretaria.


<div align="center">
  <img src="../documents/assets/img/secretaria.png" width="25%">
  <p><b>Fonte:</b> Domínio gratuito e alterado pelos autores do grupo no Tiled</p>
</div>

Para realizar a entrevista da secretária com a personagem, implementamos uma mecânica de proximidade, onde verificamos a distância entre as duas e exibimos na tela o comando para iniciar a interação (conversa).

```
const distancia = Phaser.Math.Distance.Between(
            this.player.x, this.player.y,
            this.npc.x,    this.npc.y
        );


        if (distancia < 80) {
            this.interactionMensage.setVisible(true).setText('Pressione E para interagir');
            if (Phaser.Input.Keyboard.JustDown(this.keyE)) {
                this._abrirDialogo(this.secretariaFalas);
            }
        } else {
            this.interactionMensage.setVisible(false);
```

Essa comunicação serve como “gatilho” para o puzzle sobre IA (descrito no tópico 4.2.4 desta seção), estabelecido no enredo, onde a secretária valida se o estagiário possui os conhecimentos básicos necessários para estar na empresa em atividade.

#### 4.2.2. Interface e customização do sistema de textbox

Nesta parte, focamos na personalização da narrativa e no design da interação através de uma cena independente chamada de ‘DialogScene’.

Nela melhoramos esteticamente as caixas de texto utilizadas nas interações com NPC’s e desenvolvemos uma ferramenta que permite o usuário interagir diretamente com a narrativa, inserindo seu próprio nome, tornando o jogo mais personalizado e criando uma conexão maior entre o jogador e a personagem.

<div align="center">
  <img src="./assets/img/Textbox_secretaria.png" width="60%">
  <p><b>Fonte:</b> Feito pelos autores do grupo no Tiled</p>
</div>

<div align="center">
  <img src="./assets/img/nome_usuario.png" width="60%">
  <p><b>Fonte:</b> Ferramenta para o usuário inserir um nickname</p>
</div>

```
_showDialog(index) {
    if (index >= this.DIALOG.length) { this._endDialog(); return; }

    const entry   = this.DIALOG[index];
    const speaker = entry.speaker.replace('{NAME}', this.playerName);
    const text    = entry.text.replace('{NAME}', this.playerName);
    const color   = entry.type === 'player' ? '#ffff00' : '#ffffff';

    this.speakerText.setText(speaker).setColor(color);

    if (entry.type === 'input') this._showInputMode();
    else this._typeText(text);
  }
```

Além disso, a DialogScene implementa um efeito de "máquina de escrever" (typewriter), onde o texto é revelado gradualmente (um caractere a cada 48ms), melhorando o ritmo da leitura e tornando mais dinâmico.

#### 4.2.3. Dinâmica de ambiente: Portas interativas

Desenvolvemos também um sistema de portas automáticas que reagem à proximidade do jogador. Tecnicamente, utilizamos uma lógica de callback de colisão que verifica o estado da porta. Se o jogador colidir com a porta e ela não estiver bloqueada, a animação open_door (de abrir a porta) é acionada.
Além disso, caso o jogador não tenha completado a entrevista (conversa/interação com a NPC secretária) ele não consegue atravessar uma porta e avançar para as próximas partes do mapa

<div align="center">
  <img src="../documents/assets/img/porta_aberta.png" width="35%">
  <p><b>Figura:</b> Porta aberta</p>
</div>

<div align="center">
  <img src="../documents/assets/img/porta_fechada.png" width="35%">
  <p><b>Figura:</b> Porta fechada</p>
</div>

```
this.physics.add.collider(this.player, door, null,
                (obj1, obj2) => {
                    if (!door.opened && !door.block) {
                        door.anims.play('open_door', true);
                        door.once('animationcomplete', () => door.opened = true;})} return !door.opened;
```

#### 4.2.4. Implementação da mecânica do primeiro puzzle

O primeiro desafio técnico foi criado como um puzzle no estilo "Drag and Drop" (arrastar e soltar). A mecânica consiste em cards que representam conceitos básicos de IA (extraídos do conteúdo AI Literacy da IBM), que devem ser alocados em suas categorias correspondentes.

Implementamos uma lógica de verificação em tempo real que fornece feedback visual ao jogador, indicando se a associação está correta ou incorreta.

<div align="center">
  <img src="../documents/assets/img/puzzle1.png" width="60%">
  <p><b>Figura:</b> Primeiro puzzle</p>
</div>

#### 4.2.5. Dificuldades encontradas

Tivemos dificuldades para criar o sistema de interação do personagem com o NPC, com transição de falas e interrupção da movimentação do personagem para a abertura do ‘DialogScene’ (diálogo da entrevista).

Além disso, a criação da nova textbox personalizada demandou a manipulação de elementos do DOM (HTML) para permitir a inserção do nome do usuário.

Por fim, a estruturação da mecânica de puzzle, validação de cards foi difícil, além da criação de uma lógica de mini-game que converte o conteúdo da IBM em algo mais interativo e que fornecesse feedback em tempo real para o jogador.

#### 4.2.6. Próximos passos

- Implementação total do conteúdo técnico sobre IA nos cards do puzzle;
- Elaboração lógica do sistema de "Pontos de Prestígio" para a progressão de cargo da protagonista;
- Criação de uma tela de tutorial que orienta o jogador sobre a movimentação com as teclas WASD
- Elaboração do roteiro da segunda fase do jogo, bem como a interação com o diretor (personagem NPC)
- Desenvolver um sistema de seleção de skins, permitindo ao jogador escolher diferentes personagens (feminino/masculino)
- Implementação de avisos ao usuário se aproximar de portas fechadas como: “suba para a próxima fase para desbloquear outras partes do mapa”

## 4.3. Desenvolvimento intermediário do jogo (sprint 3)

O desenvolvimento do Climb.exe na terceira sprint teve como finalidade o aprofundamento da narrativa do jogo e a conclusão da primeira fase, em que o jogador será um estagiário da Nexus Corp. Além disso, adicionamos funcionalidades para trazer profundidade e complexidade ao nosso jogo, como música de fundo, tela de seleção de personagem e um menu de pause.

### 4.3.1 Música de fundo

<div align="center">
  <img src="../documents/assets/img/menu_som.png" width="60%">
  <p><b>Figura:</b> Menu para ligar e desligar som e música do jogo</p>
</div>

Adicionamos ao Climb.exe uma dinâmica de som, implementada através de gerenciadores de áudio que permitem o controle de volume e execução de trilhas.

Essa funcionalidade, trouxe consigo um menu para dar a opção de escolha ao usuário de jogar com ou sem som e música em segundo plano do jogo.

### 4.3.2 Tela de seleção de personagens

Buscando aprofundamento na questão de representatividade ao usuário, criamos um menu de seleção de personagens contendo quatro esteriótipos principais de: Homem branco, homem negro, mulher branca e mulher negra. O sistema altera o sprite sheet global do jogador com base na escolha inicial, mantendo as mesmas propriedades de colisão e movimentação.

Ainda pecamos nesse aspecto, por não abarcar outras representações como tons de peles mais abrangentes e personagens PCDs. Planejamos adicionar esses personagens futuramente no nosso projeto.

<div align="center">
  <img src="../documents/assets/img/tela_personagens.png" width="60%">
  <p><b>Figura:</b> Menu para escolha do personagem</p>
</div>

### 4.3.3 Menu de pause

Trouxemos um menu de pause que pode ser acionado clicando na tecla ESC. Essa tela possui a função de interromper o progresso atual através de um botão de 'Resume', que serve para o jogador pausar e voltar exatamente de onde parou futuramente, desta forma, ele não perde todo o progresso que fez em sua jogatina.

Nessa tela também, faz-se presente um botão de options que abre o menu para ativar e desativar o som e a música. Além disso, essa tela conta com instruções dos botões úteis para os jogadores e a logo do jogo.

<div align="center">
  <img src="../documents/assets/img/menu_pause.png" width="60%">
  <p><b>Figura:</b> Menu de pause</p>
</div>

### 4.3.4 Tela de contextualização

Foi implantada também uma tela de contextualização ao usuário que aparece ao iniciar o jogo pela primeira vez. Tal cena serve para explicar um pouco do background e introduzir o jogador na narrativa do Climb.exe.

<div align="center">
  <img src="../documents/assets/img/contexto1.png" width="50%">
  <p><b>Figura:</b> Primeira tela de contexto</p>
</div>

<div align="center">
  <img src="../documents/assets/img/contexto2.png" width="50%">
  <p><b>Figura:</b> Segunda tela de contexto</p>
</div>

### 4.3.5 Mudanças de cargo

Ao ser promovido, é acionado um Shader de Pixelização (diminuição da resolução aparente) junto de um pequeno diálogo parabenizando o jogador falado pelo narrador quando ele é promovido e avança o nível.

    changeRoleAnim() {
        const role_index = this.registry.get('role_index');
        const closeAnim = this.cameras.main.postFX.addPixelate(32);
        const openAnim = this.cameras.main.postFX.addPixelate(1);

        this.tweens.add({
            targets: closeAnim,
            amount: { from: 1, to: 32 },
            duration: 1000,
            ease: 'linear',
            onComplete: () => {
                closeAnim.amount = 32;
                this.player.setPosition(782, 1900);
                this.player.setVelocity(0);
                this.player.body.reset(782, 1900);
                this.player.setFrame(1);

                // Resetar estado dos NPCs e esconder mensagens
                this.npcs.forEach(npc => {
                    npc.nearZone = false;
                    npc.messageHappened = false;
                });
                this.interactionMensage.setVisible(false);
                this.exclamationIcon.setVisible(false);
                this.dialogIcon.setVisible(false);
                this._abrirDialogo(this.rolesData[role_index]);

                this.cameras.main.postFX.remove(closeAnim);
                this.tweens.add({
                    targets: openAnim,
                    amount: { from: 32, to: 1 },
                    duration: 1000,
                    ease: 'linear',
                    onComplete: () => {
                        openAnim.amount = 4;
                        this.cameras.main.postFX.remove(openAnim);
                    }
                })
            }
        })

    }

### 4.3.6 Outras mudanças

Nessa sprint foi adicionado o restante dos puzzles e a conclusão da fase 1. Houve a estruturação de toda a narrativa e a implementação dos NPCs e caixas de texto indicando um ponto de exclamação quando há interação disponível. Ajustamos as hitboxes dos puzzles de empurrar objetos para evitar que o jogador atravesse o cenário ou fique preso em cantos (soft-lock).

    configureNpc(npc) {
        const name = npc.name;
        const direction = npc.getData('direction');
        if(this.textures.exists(name)) {
            npc.setTexture(name)
        } else {
            npc.setTexture('general');
        }
        npc.setDepth(55);
        npc.nearZone = false;
        npc.messageHappened = false;
        npc.won1 = npc.getData('won1');
        npc.won2 = npc.getData('won2');

        // npc.setImmovable(true);
        switch (direction) {
            case 'down': npc.setFrame(1); break;
            case 'up': npc.setFrame(10); break;
            case 'left': npc.setFrame(4); break;
            case 'right': npc.setFrame(7); break;
            default: npc.setFrame(1); break;
        }
        const npcZone = this.add.zone(npc.x, npc.y+8, 160, 100);
        const npcZone2 = this.add.zone(npc.x, npc.y+8, 180, 120);
        this.physics.add.existing(npcZone, true);
        this.physics.add.existing(npcZone2, true);
        this.physics.add.overlap(this.player, npcZone, () => {
            npc.nearZone = true;
            if(typeof this.speechs[name][this.registry.get('role_index')] === 'undefined') return;
            this.interactionMensage.setVisible(true).setText(`Pressione E para interagir com ${name}`);
            this.exclamationIcon.setVisible(true).setPosition(npc.x + 5, npc.y - 25).setDepth(100);
            npc.messageHappened = true;
            if (Phaser.Input.Keyboard.JustDown(this.keyE)) {
                this._abrirDialogo(this.speechs[name][this.registry.get('role_index')].speech, this.speechs[name][this.registry.get('role_index')].puzzle, npc);
                this.exclamationIcon.setVisible(false);
                this.dialogIcon.setVisible(true).setPosition(npc.x + 5, npc.y - 25).setDepth(100);
            }
        });
        this.physics.add.overlap(this.player, npcZone2, () => {
            if(npc.messageHappened && !npc.nearZone) {
                this.interactionMensage.setVisible(false);
                this.dialogIcon.setVisible(false);
                this.exclamationIcon.setVisible(false);
            }
            if (npc.nearZone) {
                npc.nearZone = false; // Reseta a flag ao sair da zona
            }
        });
    }

<div align="center">
  <p> Trecho do código responsável pelo carregamento dos NPCs e seus respectivos diálogos e puzzles</p>
</div>

<div align="center">
  <img src="../documents/assets/img/exclamacao.png" width="35%">
  <p><b>Figura:</b> Representação da indicação de interação disponível</p>
</div>

### 4.3.7 Desafios e Próximos Passos

Durante esta sprint, o maior desafio técnico foi a implementação do Menu de Pause, especificamente garantir que todos os elementos da física e temporizadores fossem interrompidos corretamente sem gerar bugs no retorno à partida.

Para o futuro, além da expansão da diversidade no elenco de personagens já mencionada, planejamos otimizar o sistema dos puzzles e iniciar o desenvolvimento da segunda fase, que trará novas mecânicas de "escalada" narrativa e técnica dentro da Nexus Corp e uma mecânica diferente de puzzles.

## 4.4. Desenvolvimento final do MVP (sprint 4)

Trouxemos ao Climb.exe na quarta sprint o desenvolvimento final do MVP, que agora consta com três fases principais, a do usuário enquanto estagiário, analista de dados junior e especialista em IA aplicada. Além disso, trouxemos maior interatividade por meio de sons e HUDs em nosso jogo. 

### 4.4.1 Sons

Adicionamos efeitos e trilhas sonoras no jogo, trazendo assim maior interatividade e troca de informação com o jogador.

Som de digitação na tela de contextualização:

        this.typing1 = this.sound.add   ('typing1', { volume: 0.6 });
        this.typing2 = this.sound.add('typing2', { volume: 0.6 });
        this.typing3 = this.sound.add('typing3', { volume: 0.6 });
        this.typing4 = this.sound.add('typing3', { volume: 0.6 });

        this.audio = [this.typing1, this.typing2, this.typing3, this.typing4];
        ....
        const randomIndex = Phaser.Math.Between(0, this.audio.length - 1);
        this.audio[randomIndex].play();

Música dos puzzles:

    // Music
    const bgMusic = this.registry.get('bgMusic');
    if (bgMusic && bgMusic.isPlaying) {
      bgMusic.pause();
    }
    this.musicPuzzle = this.sound.add('puzzleMusic', { loop: true }); 
    this.musicPuzzle.play();

_Mais informações nas seções 3.3.5 e 3.3.6_

### 4.4.2 HUDs

Para facilitar a navegação, adicionamos um indicador simbolizado por meio de um ponto de exclamação sobre as portas, que sinaliza quando o jogador já pode progredir de nível.

<div align="center">
  <img src="./assets/sprites/exclamationG.png">
  <p><b>Figura:</b> Representação da indicação de próximo nível alcançado</p>
</div>

### 4.4.3 Fase 2

Agora, o jogo consta com um nível onde o personagem desempenh a a funçãode Analista de dados júnior. Desta forma, seus puzzles são mais complexos e requerem um conhecimento mais aprofundado sobre os conceitos abordados nos cursos da plataforma IBM Skillsbuild.
Ao avançar de nível, o usuário libera uma nova sala, onde será realizado todos os outros desafios. Essa sala contará com a presença dos mesmos NPCs da fase 1, porém com diferentes diálogos e tarefas passadas para o analista, dessa forma, conseguimos criar uma maior interatividade e linearidade no enredo do jogo.

<div align="center">
  <img src="../documents/assets/img/puzzle2img.jpeg" width="60%">
  <p><b>Figura:</b> Exemplo de puzzle abordado na fase 2</p>
</div>

Trouxemos uma mudança na mecânica do jogo nessa fase. O usuário precisa alocar um card em uma das duas categorias presentes, escolhendo aquela que mais se adequa a situação. Mantivemos o sistema de feedbacks de acertos e erros, porém agora com os efeitos sonoros que trazem maior interatividade com o usuário.

O código abaixo ilustra de forma resumida o formato dos puzzles da fase dois a partir da utilização de duas zonas principais, onde o usuário deve alocar cards de contextos diferentes em cada uma delas:

    const formatOption = (tipo) => {
        if (tipo === "SENSIVEIS") return "DADOS SENSÍVEIS";
        if (tipo === "COMUNS") return "DADOS COMUNS";
        if (tipo === "LIMPOS") return "DADOS LIMPOS";
        if (tipo === "RUIDOSOS") return "DADOS RUIDOSOS";
        if (tipo === "NLP_RESOLVE_BEM") return "RESOLVE BEM";
        if (tipo === "NLP_TEM_DIFICULDADE") return "TEM DIFICULDADE";
        return tipo.replace(/_/g, " ");
    };

    // ZONA ESQUERDA
    this.add.text(CX - 240, SLOT_Y - 50, formatOption(typeLeft), { ...this.HUD_SM, fill: '#66ccff' }).setOrigin(0.5);
    this.leftLabel = this.add.text(CX - 240, SLOT_Y - 50, formatOption(typeLeft), { ...this.HUD_SM, fill: '#66ccff' }).setOrigin(0.5);
    this.slotGfxLeft = this.add.graphics();
    this._drawSlot(this.slotGfxLeft, CX - 240, SLOT_Y + 20, false);
    
    this.slotLeft = this.add.rectangle(CX - 240, SLOT_Y + 20, 240, 90, 0x000000, 0).setInteractive({ dropZone: true });
    this.slotLeft.setData("tipoZona", typeLeft);

    // ZONA DIREITA
    this.add.text(CX + 240, SLOT_Y - 50, formatOption(typeRight), { ...this.HUD_SM, fill: '#ff6666' }).setOrigin(0.5);
    this.rightLabel = this.add.text(CX + 240, SLOT_Y - 50, formatOption(typeRight), { ...this.HUD_SM, fill: '#ff6666' }).setOrigin(0.5);
    this.slotGfxRight = this.add.graphics();
    this._drawSlot(this.slotGfxRight, CX + 240, SLOT_Y + 20, false);
    
    this.slotRight = this.add.rectangle(CX + 240, SLOT_Y + 20, 240, 90, 0x000000, 0).setInteractive({ dropZone: true });
    this.slotRight.setData("tipoZona", typeRight);

### 4.4.4 Fase 3

Já nessa fase, o jogador agora desempenha o papel de Especialista em IA aplicada, dessa forma, seus desafios são ainda mais complexos e demandando uma junção entre conhecimentos aprofundados dos conteúdos dos cursos com as habilidades construídas para avançar os puzzles. 

<div align="center">
  <img src="./assets/img/puzzle3img.jpeg" width="60%">
  <p><b>Figura:</b> Exemplo de puzzle abordado na fase 3</p>
</div>

Nessa fase, a mecânica é de movimentar uma caixa caindo no estilo Tetris e alocá-la no local correto conforme a descrição dividida em 2 caixas de texto na tela. Por exemplo, no caso mostrado na imagem, a caixa deverá ser alocada na caixa de "Dado inconclusivo", pois esse engajamento constante não implica que o usuário esteja necessariamente interessado no produto, haja vista que ele nunca compra nada.

Segue uma versão resumida do código usado para a implementação dos puzzles da fase 3:

    console.log('Dados recebidos em PuzzleLevel3Scene:', this.dados);

        const map = this.make.tilemap({ key: 'Puzzle3' });

        // Names must match the (now fixed) dataPuzzle.json tileset names
        const tilesets = [
            map.addTilesetImage('factoryTiles',  'factoryTiles'),
            map.addTilesetImage('monitorTiles',  'monitorTiles'),
        ];

        // Tile layers — bg underneath, path on top
        const bgLayer   = map.createLayer('bgLayer',   tilesets, 0, 0).setDepth(0);
        const pathLayer = map.createLayer('pathLayer', tilesets, 0, 0).setDepth(1);
        const dropLayer = map.createLayer('dropLayer', tilesets, 0, 0).setDepth(3)

        // 'monitors' is an object layer (objectgroup), not a tile layer
        const monitorsLayer = map.getObjectLayer('monitorObjLayer');
        if (monitorsLayer) {
            monitorsLayer.objects.forEach(obj => {
                this.physics.add.existing(obj, true)
                this.columnsBox.push(obj)
                console.log(obj.x)
                console.log(this.dados.classes[obj.id-1])
                this.add.text(obj.x+64, obj.y+16, this.dados.classes[obj.id-1], this.HUD_SM)
                    .setOrigin(0.5, 0.5) // Tiled y is bottom-left of object
                    .setDepth(3);
            });
        }

        let puzzleTittle = this.add.text(this.CX, this.CY, 'Puzzle 3: Filtragem de Dados', this.HUD_LG)
            .setOrigin(0.5)
            .setDepth(10);

        console.log(this.dados)
        let context = this.add.text(this.CX, this.CY+30, this.dados.context, this.CONTEXT).setOrigin(0.5, 0).setDepth(10)

        let overlay = this.add.rectangle(0, 0, 900, 510, 0x000000, 0.88).setOrigin(0).setDepth(3);

        const btn = this.add.rectangle(450, 300, 200, 50, 0x4a00e0)
            .setInteractive()
            .setDepth(4); // must be above overlay (depth 3)

        const label = this.add.text(450, 300, 'Start', this.HUD)
            .setOrigin(0.5)
            .setDepth(5); // must be above button


### 4.4.5 Implementação da matemática

Além dos avanços das novas fases do jogo, adicionamos uma função físico-matemática que traz uma pequena animação no início do jogo. O personagem se desloca durante 0,71 segundos até a posição inicial, para fazer essa aplicação, unimos as fórmulas do movimento uniforme e movimento uniformimente variado.

_Mais informações na seção 3.8_  

### 4.4.6 Desafios e implementações futuras

Tivemos um pequeno problema em relação a implementação da trilha sonora autoral e grande parte do nosso tempo foi alocada no desenvolvimento da fase 2 e 3. 
Já na próxima sprint, planejamos refinar o jogo, fazendo alguns ajustes estéticos e resolvendo alguns bugs ainda presente em nosso jogo.

## 4.5. Revisão do MVP (sprint 5)

Na sprint 5, resolvemos alguns bugs ainda presente no jogo, como um pequeno problema na trilha sonora e o travamento do jogo após sair de um dos puzzles da fase 3. Além disso, desenvolvemos algumas features estéticas ao jogo, como a adição de mais enfeites nas salas do escritório e a criação de uma tela de de créditos ao jogo. 

### 4.5.1. Estética do jogo

Resolvemos adicionar mais enfeites ao jogo, a fim de deixa-lo mais atrativo ao público alvo. Adicionamos um layout de setinhas na tela inicial do jogo, representando que o jogador pode utilizar essas teclas para movimentar seu personagem. Ainda na tela inicial, fizemos um novo botão de créditos, que leva o usuário a uma cena com a foto e o nome de todos os integrantes do grupo. 
Ademais, adicionamos movimentação à exclamação que aparece em cima da porta quando o jogador avança de fase, assim ficando mais claro ao player qual é o próximo passo a ser seguido.

### 4.5.2 Feedbacks do Playtest

Após realizarmos o playtest, tanto com o público alvo, quanto com o próprio representante da IBM, fomos capazes de obter informações de suma importância para melhorar ao máximo a experiência do usuário no Climb.exe.
Fizemos uma filtragem sobre quais feedbacks valiam a pena serem levados a frente e fizemos a aplicação das mais importantes em nosso projeto, como o aumento da hitbox da porta, o incremento do tempo dedicado a leitura do problema nos puzzles da fase 3 e a adição da funcionalidade de fechar o puzzle com a tecla "esc".

### 4.5.3 Resolução de bugs

A principal missão do grupo foi refinar o jogo e deixa-lo sem bugs para a melhor experiência do usuário final. Desta forma, grande parte do tempo dessa sprint foi dedicado à resolução dessas pequenas falhas técnicas. 

### 4.5.4 Expansão Narrativa e Interatividade

Para aumentar a imersão e deixar o ambiente corporativo da Nexus Corp mais vivo e responsivo, implementamos um sistema de interação com elementos secundários do cenário. Agora, ao explorar o escritório e se aproximar de certos objetos, o jogador recebe mensagens contextuais — como, por exemplo, o texto "Vai um cafezinho aí?" ao interagir com a máquina de café.

<div align="center">
  <img src="../documents/assets/img/interacao1.jpeg" width="35%" >
  <img src="../documents/assets/img/interacao2.jpeg" width="35%" >
  <p><b>Figuras:</b> Interação com objetos do mapa</p>
</div>

Além disso, estruturamos a conclusão narrativa desta etapa do projeto com a adição da interação com o antagonista. O jogador agora chega à fase final do MVP, que consiste em um diálogo decisivo contra o chefe do setor de IA. Para alinhar as expectativas em relação ao escopo, incluímos uma indicação visual nessa cena informando que as mecânicas completas dessa "batalha final" ainda estão em desenvolvimento para as versões futuras do jogo.

<div align="center">
  <img src="../documents/assets/img/interacao1_chefe.jpeg" width="35%" >
  <img src="../documents/assets/img/interacao2_chefe.jpeg" width="35%" >
  <p><b>Figuras:</b> Interação e diálogo com o chefe (supervisor)</p>
</div>

<div align="center">
  <img src="../documents/assets/img/fase4.jpeg" width="35%" >
  <p><b>Figuras:</b> Informação sobre a fase em desenvolvimento</p>
</div>

# <a name="c5"></a>5. Testes

## 5.1. Casos de Teste (sprints 2 a 4)

Os casos de teste são procedimentos sistemáticos utilizados para verificar se as funcionalidades do sistema operam conforme o esperado e se os requisitos técnicos foram atendidos. Eles servem para identificar falhas de integração, erros de lógica e problemas de usabilidade, garantindo a fluidez na experiência do usuário.

| \#  | pré-condição                                                                                    | descrição do teste                                                                     | pós-condição                                                                                                                                                         |
| --- | ----------------------------------------------------------------------------------------------- | -------------------------------------------------------------------------------------- | -------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| 1   | O jogo deve estar na tela de abertura                                                           | Clicar no botão "Start"                                                                | A cena `Start` deve ser encerrada e a cena `CharacterScene` deve ser inicializada                                                                                    |
| 2   | O personagem deve estar no mapa próximo à secretária (NPC)                                      | Aproximar o personagem da secretária até um distância inferior a 120 pixels            | A mensagem "Pressione E para interagir" deve tornar-se visível na tela, e o simbolo de exclamação deve aparecer sobre o NPC                                          |
| 3   | A mensagem de interação (com um NPC) deve estar ativa                                           | Pressionar a tecla "E" do teclado                                                      | A movimentação do personagem deve pausar e a `DialogScene` (diálogo) deve sobrepor o mapa, durante a interação o simbolo em cima do NPC deve mudar de "!" para "..." |
| 4   | O diálogo deve atingir o momento de inserção do nome do usuário (nickname)                      | Inserir um nome no campo de texto e pressionar "Enter"                                 | O atributo `playerName` deve ser atualizado e o nome deve aparecer dinamicamente nas falas seguintes                                                                 |
| 5   | O jogador deve estar em frente a uma porta bloqueada                                            | Tentar atravessar a porta antes de completar a interação necessária (com a secretária) | A porta deve atuar como um obstáculo físico, impedindo a passagem                                                                                                    |
| 6   | O diálogo com a Secretária deve ser finalizado                                                  | Pressionar "Enter" ou "Espaço" na última fala do roteiro                               | A `DialogScene` deve fechar e a cena do `PuzzleLevel0Scene` (primeiro puzzle) deve ser iniciada automaticamente                                                      |
| 7   | O jogo deve estar na `Puzzle1Scene` com as peças azuis visíveis                                 | Clicar e arrastar uma das peças (conteiners) de opção                                  | O objeto deve seguir o movimento do cursor, mantendo o offset correto entre o clique e o centro da peça                                                              |
| 8   | Uma peça deve ser arrastada para a drop zone (slot - retângulo branco no centro)                | Posicionar a peça dentro dos limites do retângulo de "SOLTE AQUI"                      | O quadrado branco (slot) tem que ficar azul, avisando que você pode soltar ali                                                                                       |
| 9   | O jogador está arrastando uma peça                                                              | Solta a peça em qualquer lugar vazio do mapa, fora do quadrado central                 | A peça deve "voar" sozinha de volta para o lugar de onde ela saiu originalmente                                                                                      |
| 10  | Uma peça do tipo "ERRO" deve ser solta no slot                                                  | Arrastar a opção incorreta para o alvo e soltar                                        | Uma janela de feedback com borda vermelha deve surgir e o botão deve exibir "TENTAR NOVAMENTE", 0 pontos devem sem somados aos pontos de intelecto                   |
| 11  | A janela de erro está aberta na tela                                                            | Clicar no botão "TENTAR NOVAMENTE"                                                     | A janela de aviso some e a peça volta para o lugar que estava para o jogador tentar de novo                                                                          |
| 12  | O jogador arrastou a opção certa (ou meio certa) para o retângulo central                       | Soltar a peça correta (ou meio certa) dentro do retângulo                              | Uma janela com borda verde (ou amarela) deve abrir com um feedback, 10 pontos ou 5 pontos, respectivamente, devem ser somados aos pontos de intelecto                |
| 13  | A janela de acerto está aberta na tela                                                          | Ler a explicação e clicar no botão "CONTINUAR"                                         | Se os pontos atingirem o limite necessário, a animação 'pixeled' deve rodar e o cargo deve ser atualizado. Caso contrário, apenas retorna ao mapa.                   |
| 14  | Seleção de personagens aberta na tela                                                           | Clicar em um personagem                                                                | A cena CharacterScene deve fechar e a cena de introdução narrativa (Context) deve ser iniciada.                                                                      |
| 15  | Cargo Estagiario atualizado                                                                     | andar até a primeira porta                                                             | A primeira porta que antes estava bloqueada deve abrir                                                                                                               |
| 16  | Primeira porta Desbloqueada                                                                     | andar até a range do NPC da primeira fase                                              | Interagir com o NPC, dialogo deve abrir, após dialogo dois puzzles devem abrir e funcionar como os puzzles prévios                                                   |
| 17  | Dois puzzles da primeira fase completos de maneira correta e um de maneira parcialmente correta | somar 25 pontos na primeira fase com os pontos adquiridos na fase 0                    | Animação "pixeled" deve rodar e o cargo deve ser atualizado para Analista                                                                                            |
| 18  | A tela narrativa (Context) deve estar aberta e digitando o texto                                | Pressionar a tecla "Enter" enquanto o texto ainda está aparecendo letra por letra      | A digitação automática deve ser interrompida e o parágrafo inteiro deve aparecer instantaneamente na tela, exibindo [Pressione Enter]                                |
| 19  | A cena World (mapa) deve estar ativa e o jogador controlando a personagem                       | Pressionar a tecla "ESC"                                                               | A movimentação deve pausar, a cena atual deve ser suspensa e o Menu Inicial (Start) deve voltar para a tela (pausa do jogo)                                          |
| 20  | O Menu Inicial (Start) deve estar ativo na tela                                                 | Clicar no botão da engrenagem (Options)                                                | A cena de Start dorme e a cena Options (configurações) é sobreposta na tela                                                                                          |
| 21  | A cena Options está aberta e a música de fundo está tocando                                     | Clicar no ícone de Áudio/Música (SoundOn)                                              | O ícone deve mudar para "SoundOff", o registro interno deve ser atualizado e a música de fundo deve ser pausada                                                      |
| 22  | A personagem está em frente a uma porta já desbloqueada                                         | Andar na direção da porta até invadir a zona de colisão                                | A animação open_door deve tocar e a porta deve perder a colisão física, permitindo a passagem                                                                        |
| 23  | Jogador tenta refazer um puzzle já resolvido com o NPC                                          | O jogador interage com o NPC, abre o PuzzleLevel1 e acerta as respostas novamente      | Como os pontos já foram dados, a pontuação global (score) não deve aumentar, evitando farm infinito de pontos                                                        |
| 24  | O Menu Inicial (Start) deve estar ativo na tela                                                 | Clicar no botão "Credits" (Créditos)                                                   | A cena Start deve parar e a cena Credits deve ser trazida para o topo da tela (imagem com integrantes)                                                               |
| 25  | A cena de Créditos (Credits) deve estar ativa na tela                                           | Clicar no botão de voltar (backButton)                                                 | A cena Credits deve ser encerrada e o Menu Inicial (Start) deve ser aparecer                                                                                         |
| 26  | A cena World (mapa) deve estar ativa e o personagem em movimentação livre                       | Pressionar as teclas "E" e "H" simultaneamente                                         | O áudio secreto "hehe" deve tocar                                                                                                                                    |
| 27  | O personagem está sobre uma zona de descrição interativa do mapa                                | Pressionar a tecla "E" do teclado                                                      | A movimentação deve pausar e uma caixa de diálogo contendo a descrição específica do objeto deve ser aberta                                                          |
| 28  | Qualquer cena de Puzzle (Level 0, 1, 2 ou 3) deve estar ativa                                   | Pressionar a tecla "ESC"                                                               | A música do puzzle deve parar, a cena do puzzle atual deve ser encerrada (stop) e a cena World deve ser retomada                                                     |
| 29  | O PuzzleLevel2Scene deve estar ativo com os dois retângulos de resposta na tela                 | Arrastar uma peça para a zona de drop da ESQUERDA ou DIREITA                           | O retângulo alvo deve mudar de cor (roxo) ao receber o hover, confirmando que a zona de colisão daquela categoria específica está ativa                              |
| 30  | O PuzzleLevel2Scene deve estar ativo e o jogador soltou uma peça no slot                        | O tipo da peça não bate com a categoria da zona                                        | O sistema valida o erro e exibe a janela de feedback com borda vermelha e botão "Tentar Novamente"                                                                   |
| 31  | A tela inicial de qualquer puzzle da fase 3 está aberta na tela                                 | Clicar no botão "Start"                                                                | A cena atual entra em pausa e a cena de tutorial é aberta em formato de pop-up, bloqueando o início do jogo até que o jogador termine de ler as instruções           |
| 32  | A tela de tutorial do Puzzle 3 está ativa                                                       | Apertar ENTER após completar a leitura                                                 | A cena de tutorial é encerrada, a cena do Puzzle 3 é retomada e o minigame inicia oficialmente com o cronômetro                                                      |
| 33  | O PuzzleLevel3Scene está ativo e uma caixa está caindo (timer esgotado)                         | Pressionar as teclas "Q" ou "E"                                                        | A caixa em queda deve se mover instantaneamente para a coluna da esquerda (Q) ou direita (E)                                                                         |
| 34  | O PuzzleLevel3Scene está ativo e uma caixa está caindo                                          | Pressionar e segurar a tecla "SPACE" (Espaço)                                          | A velocidade de queda vertical da caixa deve sofrer um boost, caindo mais rápido                                                                                     |
| 35  | O PuzzleLevel3Scene está ativo e uma caixa chega ao fundo do mapa                               | A caixa atinge o chão na coluna considerada CORRETA                                    | O retângulo central pisca em verde, exibe "CORRETO!", o áudio positivo toca e o placar interno soma 2 pontos                                                         |
| 36  | O PuzzleLevel3Scene está ativo e uma caixa chega ao fundo do mapa                               | A caixa atinge o chão na coluna considerada ERRADA                                     | O retângulo central pisca em vermelho, exibe "ERRADO!", o áudio negativo toca e nenhum ponto é somado                                                                |
| 37  | O jogador terminou todas as caixas do PuzzleLevel3Scene                                         | Atingir uma pontuação total inferior a 10 pontos e clicar no botão "Continuar"         | A cena do puzzle deve ser reiniciada (restart), obrigando o jogador a tentar o minigame novamente para atingir a nota mínima e poder avançar                         |
| 38  | A cena World está ativa e o personagem está próximo a um objeto interativo do cenário (ex: máquina de café) | Pressionar a tecla "E" do teclado                                          | A movimentação do jogo pausa e uma caixa de diálogo é aberta exibindo a interação específica daquele objeto (ex: "Vai um cafezinho aí?")                             |
## 5.2. Testes de jogabilidade (playtests) (sprint 5)

### 5.2.1 Registros de testes

#### 5.2.1.1 Registro dos testes de guerrilha 
Os testes de guerrilha foram realizados presencialmente durante a instrução de UX, com alunos de outras turmas que não possuíam contato prévio com o jogo. O objetivo foi observar o comportamento dos jogadores no primeiro contato, sem explicações prévias, permitindo identificar dificuldades iniciais de forma espontânea.

Essa abordagem possibilitou analisar principalmente a clareza do objetivo do jogo, a compreensão das mecânicas e a usabilidade da interface ao longo da experiência.

##### Tabela de Registro – Testes de Guerrilha

| Questão | João Pereira | Mariana Costa | Felipe Alves | Carla Mendes | Bruno Rocha |
| :--- | :--- | :--- | :--- | :--- | :--- |
| **Experiência prévia?** | Sim (casual) | Não | Sim | Sim | Não |
| **Conseguiu iniciar o jogo?** | Sim | Sim | Sim | Sim | Sim |
| **Entendeu o objetivo?** | Sim | Sim | Sim | Sim | Sim |
| **Entendeu regras/mecânicas?** | Sim | Parcial | Sim | Parcial | Parcial |
| **Conseguiu progredir?** | Sim | Parcial | Sim | Sim | Parcial |
| **Apresentou dificuldades?** | Sim (Fase 3) | Sim (HUD) | Não | Sim (Fase 3) | Sim (HUD) |
| **Nota do jogo** | 7 | 6 | 8 | 7 | 6 |
| **O que gostou?** | Ideia dos puzzles | Ideia | Desafio | Ideia dos puzzles | Ideia |
| **O que melhorar?** | Fase 3 | Interface (HUD) | Feedback | Fase 3 | Interface (HUD) |

##### Observações dos testes de guerrilha

| Testador | Observações | Sugestões |
| :--- | :--- | :--- |
| **João Pereira** | Jogou bem no início, mas teve dificuldade na fase 3 | Ajustar dificuldade do puzzle |
| **Mariana Costa** | Ficou confusa com as informações na tela (HUD) | Organizar melhor a interface |
| **Felipe Alves** | Jogou sem dificuldades e entendeu rapidamente | Manter mecânicas atuais |
| **Carla Mendes** | Teve dificuldade em entender o puzzle da fase 3 | Melhorar explicação da fase |
| **Bruno Rocha** | Ficou confuso com os elementos da interface durante o jogo | Simplificar o HUD |

De forma geral, observou-se que os jogadores conseguiram compreender o funcionamento inicial do jogo sem grandes dificuldades, indicando que a introdução e as mecânicas básicas estão adequadas.

No entanto, surgiram padrões claros de dificuldade em momentos mais avançados da experiência. Dois jogadores apresentaram dificuldades específicas na fase 3, principalmente relacionadas à complexidade do puzzle, enquanto outros dois demonstraram confusão em relação às informações exibidas na interface (HUD).

Além disso, três participantes relataram algum tipo de dificuldade ao longo da progressão, o que reforça a necessidade de ajustes pontuais na clareza visual e no balanceamento das fases. A repetição desses pontos entre diferentes jogadores indica consistência nos problemas identificados.

#### 5.2.1.2 Registro dos testes com público-alvo 

Os testes com público-alvo foram realizados com estudantes universitários, que representam diretamente os jogadores para os quais o jogo foi desenvolvido.

Diferente dos testes de guerrilha, os participantes já tinham maior familiaridade com jogos, o que permitiu uma análise mais focada na experiência, dificuldade e clareza das mecânicas. Essa etapa teve como objetivo avaliar o desempenho dos jogadores ao longo da experiência completa, identificando pontos de dificuldade específicos e aspectos relacionados à interface e ao feedback do jogo.

##### Tabela de Registro – Público-Alvo

| Questão | Enzo Faria | Dominique | Pablo Marchina | Arthur Dantas | Lucas Daddazio |
| :--- | :--- | :--- | :--- | :--- | :--- |
| **Experiência prévia com games?** | Sim | Sim | Sim | Sim | Sim |
| **Conseguiu iniciar o jogo?** | Sim | Sim | Sim | Sim | Sim |
| **Entendeu o objetivo do jogo?** | Sim | Sim | Sim | Sim | Sim |
| **Entendeu as regras e mecânicas?** | Sim | Sim | Sim | Parcial (fase 3) | Parcial (fase 3) |
| **Conseguiu progredir no jogo?** | Sim | Sim | Sim | Sim | Parcial |
| **Apresentou dificuldades?** | Não | Não | Sim | Sim | Sim |
| **Que nota deu ao jogo?** | 8 | 8 | 8 | 7,5 | 7 |
| **O que gostou no jogo?** | Puzzles | Narrativa | Desafio | Ideia | Proposta |
| **O que poderia melhorar no jogo?** | Pontuação | Pontuação | Clareza | Interface | Interface |

##### Observações dos testes com público-alvo

| Jogador | Observações | Sugestões |
| :--- | :--- | :--- |
| **Enzo Faria** | Sentiu falta de um indicador claro de progressão | Mostrar pontos necessários para avançar |
| **Dominique** | Teve experiência tranquila, mas comentou sobre feedback limitado | Melhorar retorno visual |
| **Pablo Marchina** | Ignorou algumas instruções e teve leve dificuldade depois | Destacar melhor instruções |
| **Arthur Dantas** | Teve dificuldade na fase 3, principalmente no puzzle | Ajustar dificuldade e explicar melhor |
| **Lucas Daddazio** | Também achou a fase 3 confusa e cansativa | Simplificar ou dividir puzzles |


 De forma geral, os jogadores apresentaram boa compreensão inicial do jogo, conseguindo iniciar e progredir nas primeiras fases sem dificuldades. No entanto, foram identificados padrões de dificuldade em momentos mais avançados, especialmente na fase 3, mencionada por dois participantes de forma direta. Além disso, aspectos relacionados à interface e ao sistema de progressão também foram apontados, indicando a necessidade de maior clareza nessas áreas.

#### 5.2.1.3 Análise das respostas e principais conclusões

A partir dos testes realizados, foi possível identificar padrões consistentes no comportamento dos jogadores, considerando tanto o primeiro contato quanto a progressão ao longo do jogo.
Nos testes de guerrilha, observou-se que os jogadores conseguiram compreender o funcionamento inicial do jogo, mas apresentaram dificuldades pontuais ao longo da experiência, principalmente em relação à interface e a fases mais avançadas.
Já nos testes com público-alvo, os jogadores demonstraram maior facilidade na compreensão inicial, porém ainda enfrentaram dificuldades específicas, especialmente na fase 3, que foi recorrente nos relatos. Além disso, questões relacionadas ao feedback visual e à clareza das informações na interface também foram mencionadas.
De forma geral, os principais pontos identificados foram:


###### Problemas Principais
* **Sistema de progressão pouco evidente:** Falta de clareza sobre o quanto falta para avançar.
* **Fase 3:** Dificuldade elevada e estrutura de puzzle pouco clara.
* **Feedback Visual:** Ausência de retorno imediato em algumas ações do jogador.
* **Interface (HUD):** Pontos de confusão que prejudicam a fluidez.

###### Pontos Positivos
* **Ideia do jogo:** Muito bem recebida por todos os perfis de testadores.
* **Mecânicas iniciais:** Funcionam adequadamente e são fáceis de aprender.
* **Progressão:** Jogadores conseguem avançar no jogo (apesar dos gargalos).
* **Engajamento:** Feedback positivo e interesse mantido nas primeiras fases.


### 5.2.3 Melhorias

Com base nos resultados dos testes de jogabilidade, foram realizadas melhorias focadas principalmente na fase 3 e na interface do jogo, que foram os pontos com maior incidência de dificuldades entre os jogadores.

Na fase 3, foram feitos ajustes para melhorar a compreensão e reduzir a dificuldade. O tempo de queda da caixa foi aumentado, assim como o tempo disponível para o jogador ler as instruções. Além disso, foi adicionada uma tela de instrução antes do início da fase, apresentando seu funcionamento de forma mais visual e intuitiva.

Também foram implementados feedbacks visuais e sonoros durante a fase 3, com o objetivo de tornar as ações do jogador mais claras e facilitar a compreensão das interações.

Em relação à interface, foram realizados ajustes nos elementos do HUD, como a adição de movimentação no ponto de exclamação para aumentar sua visibilidade. Além disso, esse elemento foi configurado para desaparecer quando uma nova fase é liberada, evitando poluição visual.

Por fim, foram adicionados elementos decorativos ao mapa, tornando o ambiente mais agradável e contribuindo para uma experiência mais imersiva.


# <a name="c6"></a>6. Conclusões e trabalhos futuros (sprint 5)

Ao longo do desenvolvimento do Climb.exe, foi possível observar que a solução proposta conseguiu atender, de forma consistente, aos objetivos definidos na seção inicial do projeto. A principal proposta, de tornar o aprendizado de Inteligência Artificial mais dinâmico e interativo, foi alcançada por meio da utilização de mecânicas baseadas em resolução de problemas e progressão dentro de uma narrativa. Diferentemente de modelos tradicionais de ensino, o jogo exige participação ativa do usuário, o que contribui para maior engajamento.

Além disso, a relação entre teoria e prática foi bem explorada, já que o avanço no jogo depende diretamente da compreensão dos conteúdos apresentados. Esse aspecto contribui para a retenção do conhecimento, uma vez que o jogador precisa aplicar conceitos para progredir. A inserção de dilemas éticos ao longo da narrativa também se mostrou relevante, pois estimula a reflexão crítica sobre o uso da Inteligência Artificial em contextos reais. A estrutura de progressão por níveis, aliada ao sistema de pontuação, reforça a sensação de evolução e contribui para a continuidade da experiência.

### 6.1 Pontos fortes

Entre os principais pontos positivos do projeto, destacam-se:

- A integração entre conteúdo técnico e mecânicas de jogo, favorecendo uma aprendizagem mais ativa;
- A construção de uma narrativa que contextualiza os desafios e contribui para o engajamento;
- O uso de feedback imediato, facilitando a compreensão dos erros e acertos;
- A proposta de gamificação como alternativa aos modelos tradicionais de ensino;
- A organização modular do jogo, que possibilita expansões futuras.

### 6.2 Pontos a melhorar

Por outro lado, alguns aspectos ainda podem ser aprimorados:

- A interface gráfica, que ainda apresenta limitações em termos de design;
- O balanceamento da dificuldade dos puzzles, que pode não atender de forma uniforme diferentes perfis de usuários;
- A necessidade de maior refinamento técnico para evitar falhas de funcionamento;
- A ausência de elementos adicionais de engajamento, como sistemas de recompensa mais elaborados;
- A limitação na diversidade de mecânicas ao longo do jogo.

### 6.3 Plano de ações a partir dos testes

Com base nos testes realizados, foram identificadas algumas ações que podem ser implementadas em versões futuras:

- Ajustar a curva de dificuldade, com a inclusão de sistemas de apoio, como dicas progressivas;
- Revisar e padronizar a interface, buscando melhorar a experiência do usuário;
- Realizar testes mais aprofundados na lógica dos puzzles, com foco na redução de erros;
- Melhorar o gerenciamento técnico do jogo, especialmente na transição entre cenas;
- Incluir novos elementos de incentivo, como pontuações por desempenho ou conquistas.

Essas melhorias podem ser organizadas em um planejamento futuro de desenvolvimento, visando a evolução contínua da solução.

### 6.4 Ideias para melhorias futuras

Além dos ajustes identificados, o grupo também considerou possibilidades de expansão do projeto:

- Desenvolvimento de novos módulos com conteúdos mais avançados de Inteligência Artificial;
- Integração com plataformas educacionais já existentes;
- Implementação de sistemas de personalização da experiência do usuário;
- Expansão do jogo para outras áreas de conhecimento;
- Inclusão de métricas para acompanhamento do desempenho dos jogadores.

De forma geral, o Climb.exe apresenta uma proposta consistente e alinhada às demandas atuais do ensino digital, demonstrando potencial para evoluções futuras tanto do ponto de vista técnico quanto pedagógico.

# <a name="c7"></a>7. Referências (sprint 5)

ALURA. Alura | Cursos online de Tecnologia. [2026]. Disponível em: https://www.alura.com.br/. Acesso em: 8 abr. 2026.

ANTHROPIC. Claude. Disponível em: https://claude.ai/. Acesso em: 8 abr. 2026.

CHEEZYDIBBZ. Michael Jackson "HEE HEE" Sound Effect (YouTube Video Sound Effect). [S. l.], 9 out. 2022. Disponível em: https://youtube.com/shorts/tCkGAfNHygw. Acesso em: 24 maio 2024.

COURSERA. Coursera for Business. [S. l.], [202-]. Disponível em: https://www.coursera.org/business. Acesso em: 24 fev. 2026.

COURSERA. Coursera Reports Fourth Quarter and Full Year 2024 Financial Results. [S. l.], 2025. Disponível em: https://investor.coursera.com/news/news-details/2025/Coursera-Reports-Fourth-Quarter-and-Full-Year-2024-Financial-Results/default.aspx. Acesso em: 24 fev. 2026.

DEEPSEEK. DeepSeek AI. Disponível em: https://www.deepseek.com/. Acesso em: 8 abr. 2026.

ELEVENLABS. Sound Effects: computer keyboard. [S. l.], [202-]. Disponível em: https://elevenlabs.io/pt/sound-effects/computer-keyboard. Acesso em: 24 maio 2024.

FORBES. Estudo aponta que a IA está reduzindo a capacidade cognitiva das pessoas. Forbes Tech, [S. l.], 2025. Disponível em: https://forbes.com.br/forbes-tech/2025/01/estudo-aponta-que-a-ia-esta-reduzindo-a-capacidade-cognitiva-das-pessoas/. Acesso em: 24 fev. 2026.

FREEMAN, S. et al. Active learning increases student performance in science, engineering, and mathematics. PNAS, [S. l.], v. 111, n. 23, 2014.

GAME DESIGN CHARACTER WRITING TUTORIAL. GameDevAcademy.org, [S. l.], [s. d.]. Disponível em: https://gamedevacademy.org/game-design-character-writing-tutorial/. Acesso em: 23 fev. 2026.

GOOGLE. Gemini. Disponível em: https://gemini.google.com/. Acesso em: 8 abr. 2026.

HABBO. In: WIKIPÉDIA: a enciclopédia livre. Flórida: Wikimedia Foundation, 2026. Disponível em: https://pt.wikipedia.org/wiki/Habbo. Acesso em: 11 mar. 2026.

IBM. What is artificial intelligence? [S. l.], 2026. Disponível em: https://www.ibm.com/topics/artificial-intelligence. Acesso em: 26 mar. 2026.

IBM. IBM SkillsBuild. Disponível em: https://skillsbuild.org/. Acesso em: 8 abr. 2026.

IBGE. Censo Demográfico 2022: resultados do universo. Rio de Janeiro: IBGE, 2023. Disponível em: https://biblioteca.ibge.gov.br/index.php/biblioteca-catalogo?view=detalhes&id=2102068. Acesso em: 8 abr. 2026.

INSTITUTO BRASILEIRO DE GEOGRAFIA E ESTATÍSTICA (IBGE). PNAD Contínua: Acesso à internet e à televisão e posse de telefone móvel celular para uso pessoal 2023. Rio de Janeiro: IBGE, 2024. Disponível em: https://agenciadenoticias.ibge.gov.br/agencia-noticias/2012-agencia-de-noticias/noticias/41026-em-2023-88-0-das-pessoas-com-10-anos-ou-mais-utilizaram-internet. Acesso em: 19 mar. 2026.

INSTITUTO BRASILEIRO DE GEOGRAFIA E ESTATÍSTICA (IBGE). PNAD Contínua: Educação 2023. Rio de Janeiro: IBGE, 2024. Disponível em: https://www.ibge.gov.br/estatisticas/sociais/educacao/17270-pnad-continua.html. Acesso em: 19 mar. 2026.

INTELI. Protótipos entregues. [S. l.], 2026. Disponível em: https://www.inteli.edu.br/prototipos-entregues/. Acesso em: 20 fev. 2026.

INTRODUCTION TO CHARACTER DESIGN: BASIC CONCEPTS AND PRINCIPLES OF GAME DESIGN. PSU.com News, [S. l.], 19 maio 2023. Disponível em: https://www.psu.com/news/introduction-to-character-design-basic-concepts-and-principles-of-game-design/. Acesso em: 24 fev. 2026.

KAPP, Karl M. The gamification of learning and instruction: game-based methods and strategies for training and education. San Francisco: Pfeiffer, 2012.

KHAN ACADEMY. Khan Academy. Disponível em: https://pt.khanacademy.org/. Acesso em: 8 abr. 2026.

LINKEDIN. LinkedIn Learning Content Library. [S. l.], [202-]. Disponível em: https://learning.linkedin.com/content-library. Acesso em: 24 fev. 2026.

LUCID SOFTWARE. Requisitos do projeto e expectativas das partes interessadas. Lucidchart, [s. d.]. Disponível em: https://lucid.co/pt/blog/requisitos-do-projeto-e-expectativas-das-partes-interessadas. Acesso em: 27 fev. 2026.

MAYER, Richard E. Multimedia learning. 2. ed. New York: Cambridge University Press, 2009.

MDN WEB DOCS. JavaScript. Disponível em: https://developer.mozilla.org/pt-BR/docs/Web/JavaScript. Acesso em: 8 abr. 2026.

MDN WEB DOCS. HTML: Linguagem de Marcação de Hipertexto. Disponível em: https://developer.mozilla.org/pt-BR/docs/Web/HTML. Acesso em: 8 abr. 2026.

MDN WEB DOCS. CSS: Folhas de Estilo em Cascata. Disponível em: https://developer.mozilla.org/pt-BR/docs/Web/CSS. Acesso em: 8 abr. 2026.

OPENAI. ChatGPT. Disponível em: https://chatgpt.com/. Acesso em: 8 abr. 2026.

PGB. Pesquisa Game Brasil 2024. Go Gamers, SX Group e ESPM, 2024. Disponível em: https://www.pesquisagamebrasil.com.br/. Acesso em: 10 mar. 2026.

PIXABAY. Efeitos sonoros de feedback. [S. l.], [202-]. Disponível em: https://pixabay.com/pt/sound-effects/search/feedback/. Acesso em: 24 maio 2024.

PIXEL-ART SPRITE SHEETS. Pinterest, [s. d.]. Disponível em: https://www.pinterest.com/vernonfrancis/pixel-art-sprite-sheets/. Acesso em: 23 fev. 2026.

PHASER. Phaser: Desktop and Mobile HTML5 Game Framework. Disponível em: https://phaser.io/. Acesso em: 8 abr. 2026.

PLURALSIGHT. Pluralsight – Technology Skills Platform. [S. l.], [202-]. Disponível em: https://www.pluralsight.com/. Acesso em: 24 fev. 2026.

POKÉMON FireRed e LeafGreen. In: WIKIPÉDIA: a enciclopédia livre. Flórida: Wikimedia Foundation, 2026. Disponível em: https://pt.wikipedia.org/wiki/Pok%C3%A9mon_FireRed_e_LeafGreen. Acesso em: 11 mar. 2026.

PROJECT MANAGEMENT INSTITUTE (PMI). A Guide to the Project Management Body of Knowledge (PMBOK® Guide). 7. ed. Newtown Square, PA: PMI, 2021.

REUTERS. Coursera to buy Udemy, creating $2.5 billion firm to target AI training. [S. l.], 17 dez. 2025. Disponível em: https://www.reuters.com/business/coursera-udemy-merge-deal-valuing-combined-firm-25-billion-2025-12-17/. Acesso em: 24 fev. 2026.

SKILLSOFT. Form 10-K Annual Report – Fiscal Year 2025. [S. l.], 2025. Disponível em: https://www.sec.gov/Archives/edgar/data/1774675/000143774925011912/skil20250131_10k.htm. Acesso em: 24 fev. 2026.

SOMMERVILLE, Ian. Engenharia de software. 9. ed. São Paulo: Pearson Prentice Hall, 2011.

TILED. Tiled: flexible level editor. Disponível em: https://www.mapeditor.org/. Acesso em: 8 abr. 2026.

UDEMY. Udemy – Online Courses Platform. [S. l.], [202-]. Disponível em: https://www.udemy.com/. Acesso em: 24 fev. 2026.

UNDERTALE. In: WIKIPÉDIA: a enciclopédia livre. Flórida: Wikimedia Foundation, 2026. Disponível em: https://pt.wikipedia.org/wiki/Undertale. Acesso em: 11 mar. 2026.

WORLD ECONOMIC FORUM (WEF). The Future of Jobs Report 2023. Geneva: WEF, 2023. Disponível em: https://www.weforum.org/publications/the-future-of-jobs-report-2023/. Acesso em: 10 mar. 2026.

YOUTUBE. Disponível em: https://www.youtube.com/. Acesso em: 8 abr. 2026.

# <a name="c8"></a>Anexos

_Inclua aqui quaisquer complementos para seu projeto, como diagramas, imagens, tabelas etc. Organize em sub-tópicos utilizando headings menores (use ## ou ### para isso)_
