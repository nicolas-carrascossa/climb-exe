class Puzzle1Scene extends Phaser.Scene {
  constructor() {
    super({ key: "Puzzle1Scene" });
  }

  init(data) {
    // Recebe os dados do World.js
    //puzzle 1 
    this.dados = {
      situacao: "Nossa IA de triagem recebeu um currículo com informações incompletas. Qual você acha que deveria ser a ação mais adequada nesse caso?",
      opcoes: [
          {
          id: 2,
          label: "Negar automaticamente a candidatura.",
          tipo: "RIGIDO",
          feedback: "É uma decisão compreensível do ponto de vista operacional, mas pode levar à exclusão de candidatos qualificados por um erro ou omissão simples.",
          },
          {
          id: 1,
          label: "Solicitar mais informações ao candidato.",
          tipo: "CORRETO",
          feedback: "Excelente decisão. Solicitar mais informações evita julgamentos precipitados e reduz o risco de eliminar bons candidatos por falta de dados.",
          },
          {
          id: 3,
          label: "Aceitar automaticamente a candidatura.",
          tipo: "ERRO",
          feedback: "Essa abordagem ignora a necessidade de critérios mínimos para avaliação. Aceitar automaticamente pode comprometer a qualidade do processo seletivo.",
          },
      ],
    }

       //luiz cargo 1 
       //puzzle 1 
    this.puzzleLuiz = {
      situacao: "O diretor quer processar um volume gigante de dados de uma vez só. Qual hardware é mais indicado para dar essa velocidade?",
      opcoes: [
          {
          id: 3,
          label: "HD Externo.",
          tipo: "ERRO",
          feedback: "Incorreto. O HD apenas armazena os dados, ele não ajuda na velocidade do processamento do modelo",
          },
          {
          id: 1,
          label: "GPU / Processadores Gráficos.",
          tipo: "CORRETO",
          feedback: "Correta!",
          },
          {
          id: 2,
          label: "Memória RAM Comum.",
          tipo: "RIGIDO",
          feedback: "Ajuda, mas não é o motor principal. Para IA de alto desempenho, precisamos de processamento paralelo via GPU.",
          },
      ],
    }

    //puzzle 2
    this.puzzleLuiz2 = {
      situacao: "Temos milhões de linhas de dados para analisar em segundos. Qual a melhor técnica para o sistema não travar?",
      opcoes: [
          {
          id: 3,
          label: "Processamento Manual.",
          tipo: "ERRO",
          feedback: "Péssimo! Se você apaga os dados, a IA não tem o que analisar. Perdemos informação.",
          },
          {
          id: 2,
          label: "Dividir em Partes.",
          tipo: "RIGIDO",
          feedback: "Muito lento. Fazer uma coisa de cada vez faria o sistema demorar horas para terminar.",
          },
          {
          id: 1,
          label: "Processamento Paralelo.",
          tipo: "CORRETO",
          feedback: "Boa! Dividir o trabalho entre vários núcleos de processamento é o que garante a velocidade que o chefe quer.",
          },
      ],
    }

    //vitor cargo 1 
    //puzzle 1
    this.puzzleVitor1 = {
      situacao: "Precisamos de um sistema que analise o histórico de compras para prever o que o cliente quer comprar amanhã.",
      opcoes: [
          {
          id: 1,
          label: "IA Preditiva.",
          tipo: "CORRETO",
          feedback: "Exato! IAs preditivas analisam padrões passados para projetar eventos futuros (100%)",
          },
          {
          id: 2,
          label: "IA Generativa.",
          tipo: "RIGIDO",
          feedback: "Quase. A IA generativa cria coisas novas (como textos ou imagens), mas para previsões, usamos a preditiva. (50%)",
          },
          {
          id: 3,
          label: "Automação simples.",
          tipo: "ERRO",
          feedback: "Não. Automação comum apenas repete tarefas; ela não aprende com o histórico como a IA faz. (0%)",
          },
      ],
    }

    //puzzle 2
    this.puzzleVitor2 = {
      situacao: "O time quer uma IA que faça apenas uma tarefa: identificar rostos em fotos de crachá. Como chamamos essa IA focada em uma única função?",
      opcoes: [
          {
          id: 1,
          label: "IA Estreita / Narrow AI.",
          tipo: "CORRETO",
          feedback: "Perfeito! A IA Estreita é focada em realizar uma tarefa específica com alta eficiência.",
          },
          {
          id: 3,
          label: "Máquina Consciente.",
          tipo: "ERRO",
          feedback: "Erro técnico. IA é sobre processamento de dados e algoritmos, não sobre ter consciência humana.",
          },
          {
          id: 2,
          label: "IA Geral.",
          tipo: "RIGIDO",
          feedback: "Não exatamente. A IA Geral seria uma máquina capaz de fazer qualquer tarefa humana, algo que ainda é teórico.",
          },
      ],
    }

    //leo cargo 1 
    //puzzle 1
    this.puzzleLeo1 = {
      situacao: "Recebemos dados brutos do sistema. Qual é o passo técnico essencial antes de alimentar o algoritmo de IA?",
      opcoes: [
          {
          id: 2,
          label: "Escolher o Layout da Interface.",
          tipo: "RIGIDO",
          feedback: "Isso é visual. Antes de pensar na tela, precisamos garantir que o dado técnico está pronto.",
          },
          {
          id: 3,
          label: "Ligar o Servidor de Backup.",
          tipo: "ERRO",
          feedback: "Sem nexo. O backup não ajuda na preparação do modelo que está sendo treinado.",
          },
          {
          id: 1,
          label: "Tratamento e Limpeza de Dados.",
          tipo: "CORRETO",
          feedback: "Correto. Dados sujos ou mal formatados geram resultados totalmente errados.",
          },
      ],
    }

    //puzzle 2
    this.puzzleLeo2 = {
      situacao: "O sistema da empresa está usando fotos das câmeras de segurança de um shopping para treinar o reconhecimento facial de marketing. Como você agiria em relação à privacidade dessas pessoas?",
      opcoes: [
          {
          id: 2,
          label: "Verificar apenas a qualidade da imagem.",
          tipo: "RIGIDO",
          feedback: "A qualidade é importante para o modelo, mas ignorar a origem dos dados pode causar problemas éticos graves futuramente.",
          },
          {
          id: 3,
          label: "Priorizar a velocidade da entrega.",
          tipo: "ERRO",
          feedback: "Cuidado. Ignorar a ética por lucro ou pressa compromete a integridade do sistema e da sociedade.",
          },
          {
          id: 1,
          label: "Garantir Transparência e Consentimento.",
          tipo: "CORRETO",
          feedback: "Excelente. Ética em IA significa respeitar a privacidade e garantir que o uso de dados seja transparente.",
          },
      ],
    }
    

    this.opcoes = this.dados.opcoes;
    this.onEnd = data.onEnd || null; // Função para chamar quando o puzzle for resolvido
  }

  create() {
    // 1. Fundo da cena (escurece o mapa ao fundo)
    this.add
      .rectangle(0, 0, 900, 500, 0x000000, 0.7)
      .setOrigin(0)
      .setScrollFactor(0);

    // 2. Criar o Slot (Alvo/Drop Zone)
    this.criarAlvo();

    // 3. Criar as Peças (Opções de Arrastar)
    this.pecasParaReset = [];
    this.criarPecas();

    // 4. Configurar os Eventos Globais de Input (Drag and Drop)
    this.configurarInput();

    // 1. Título do Desafio (Em destaque)
    this.add
      .text(450, 25, "DECISÃO DE CONTRATAÇÃO", {
        fontSize: "24px",
        fontWeight: "bold",
        color: "#ffffff",
        backgroundColor: "#575757",
        padding: { x: 10, y: 5 },
      })
      .setOrigin(0.5)
      .setAlpha(0.7);

    // 2. A Situação/Problema (O contexto que passei antes)
    // Usamos wordWrap aqui também para o texto não vazar da tela
    this.add
      .text(450, 75, "Situação: " + this.dados.situacao, {
        fontSize: "18px",
        color: "#ffff00", // Amarelo para destacar o problema
        align: "center",
        wordWrap: { width: 600 },
      })
      .setOrigin(0.5);

    // 3. Instrução direta (Acima do Slot)
    this.add
      .text(450, 220, "Arraste a melhor conduta para o espaço abaixo:", {
        fontSize: "14px",
        color: "#cccccc",
        fontStyle: "italic",
      })
      .setOrigin(0.5);
  }

  criarAlvo() {
    // Criamos uma zona de drop centralizada no topo
    this.slot = this.add.rectangle(450, 150, 250, 80, 0xffffff, 0.2);
    this.slot.setStrokeStyle(2, 0xffffff);

    // Texto indicativo no slot
    this.add
      .text(450, 150, "SOLTE AQUI", { fontSize: "14px", color: "#ffffff" })
      .setOrigin(0.5);

    // Ativa a interatividade como Drop Zone
    this.slot.setInteractive();
    this.slot.input.dropZone = true;
  }

  criarPecas() {
    // grupo para organizar as peças
    this.opcoes.forEach((opcao, index) => {
      const xPos = 200 + index * 225; // Distribui horizontalmente
      const yPos = 400;

      // Criamos um Container para que o texto e o fundo se movam juntos
      const containerPeca = this.add.container(xPos, yPos);
      containerPeca.setData("startX", xPos);
      containerPeca.setData("startY", yPos);

      // Fundo da peça ( que será clicável)o
      const fundo = this.add
        .rectangle(0, 0, 200, 65, 0x6666ff)
        .setStrokeStyle(2, 0xffffff)
        .setInteractive({ draggable: true, useHandCursor: true }); // muda mouse para "Mãozinha"

      fundo.on("pointerover", () => {
        // hover para mudar cor
        fundo.setFillStyle(0x4444ff, 1);
        fundo.setScale(1.05);
      });

      fundo.on("pointerout", () => {
        fundo.setFillStyle(0x6666ff, 1);
        fundo.setScale(1);
      });

      // Texto da peça
      const label = this.add
        .text(0, 0, opcao.label, {
          fontSize: "18px",
          color: "#ffffff",
          align: "center",
          wordWrap: { width: 120 },
        })
        .setOrigin(0.5);

      containerPeca.add([fundo, label]);

      // Guardamos o ID da opção no container para validação posterior
      containerPeca.setData("id", opcao.id);
      // Adiciona o container ao array da classe
      this.pecasParaReset.push(containerPeca);
    });
  }

  configurarInput() {
    // Salva a posição inicial no dragStart
    this.input.on("dragstart", (pointer, gameObject) => {
      const container = gameObject.parentContainer;

      container.startX = container.x;
      container.startY = container.y;

      // fix offset entre o mouse e o container
      container.dragOffsetX = pointer.x - container.x;
      container.dragOffsetY = pointer.y - container.y;
    });

    // Evento disparado enquanto o objeto é arrastado
    this.input.on("drag", (pointer, gameObject) => {
      const container = gameObject.parentContainer;

      container.x = pointer.x - container.dragOffsetX;
      container.y = pointer.y - container.dragOffsetY;
    });

    // Evento disparado quando o objeto entra na zona de drop
    this.input.on("dragenter", (pointer, gameObject, dropZone) => {
      dropZone.setFillStyle(0x00ff00, 0.3); // Fica verde
      console.log("Esta em cima do drop zone");
    });

    // Evento disparado quando o objeto sai da zona
    this.input.on("dragleave", (pointer, gameObject, dropZone) => {
      dropZone.setFillStyle(0xffffff, 0.2); // Volta ao normal
    });

    // Evento de Drop
    this.input.on("drop", (pointer, gameObject, dropZone) => {
      const container = gameObject.parentContainer;
      const idEscolhido = container.getData("id");
      console.log("");

      // Procura qual foi o objeto escolhido
      const escolhaFeita = this.opcoes.find((opt) => opt.id === idEscolhido);

      // Posiciona a peça no slot
      container.x = dropZone.x;
      container.y = dropZone.y;

      // Chama a função de feedback
      this.mostrarJanelaFeedback(escolhaFeita);
    });

    // Se soltar fora de qualquer zona, retorna à posição original
    this.input.on("dragend", (pointer, gameObject, dropped) => {
      if (!dropped) {
        this.retornarPecas(gameObject);
      }
    });
  }

  retornarPecas() {
    console.log("Retornando peças para a posição salva...");

    this.pecasParaReset.forEach((containerPai) => {
      // Buscamos os valores que guardamos no setData
      const xOriginal = containerPai.getData("startX");
      const yOriginal = containerPai.getData("startY");

      this.tweens.add({
        targets: containerPai,
        x: xOriginal,
        y: yOriginal,
        duration: 600,
        ease: "Cubic.easeOut",
        onComplete: () => {
          // Reativa a interatividade do fundo que está dentro do container
          const fundo = containerPai.list.find((obj) => obj.input);
          if (fundo) fundo.setInteractive();
        },
      });
    });
  }

  mostrarJanelaFeedback(escolha) {
    console.log("Iniciando janela de feedback para:", escolha.label);

    // 1. Bloqueia interações
    // Usamos um check de segurança para não travar se o array estiver vazio
    if (this.containerPeca && this.containerPeca.length > 0) {
      this.containerPeca.forEach((container) => {
        // Buscamos o objeto interativo dentro do container (o retângulo)
        const interativo = container.list.find((obj) => obj.input);
        if (interativo) interativo.disableInteractive();
      });
    }

    // 2. Criar o Container da Janela
    const janela = this.add.container(450, 250).setDepth(1000);

    // 3. Definir cor baseada no tipo
    let corBorda = 0xffffff;
    if (escolha.tipo === "CORRETO") {
      corBorda = 0x00ff00;
      this.registry.set('score', this.registry.get('score') + 10); // Atualiza o nível no registro global para indicar que o puzzle foi resolvido
    } else if (escolha.tipo === "RIGIDO") {
      corBorda = 0xffff00;
      this.registry.set('score', this.registry.get('score') + 5);
    } else if (escolha.tipo === "ERRO"){
      corBorda = 0xff0000;
    }

    // 4. Desenhar o fundo da janela
    const fundo = this.add
      .rectangle(0, 0, 400, 250, 0x222222)
      .setStrokeStyle(4, corBorda);

    // 5. Texto do Feedback
    const txtFeedback = this.add
      .text(0, -20, escolha.feedback, {
        fontSize: "18px",
        wordWrap: { width: 350 },
        align: "center",
      })
      .setOrigin(0.5);

    // 6. Botão para prosseguir ou tentar de novo
    const labelBotao =
      escolha.tipo === "ERRO" ? "TENTAR NOVAMENTE" : "CONTINUAR";
    const btnPos = this.add
      .rectangle(0, 80, 200, 40, 0x444444)
      .setInteractive({ useHandCursor: true });
    const btnTxt = this.add.text(0, 80, labelBotao).setOrigin(0.5);

    janela.add([fundo, txtFeedback, btnPos, btnTxt]);

    // Botao para resetar pecas
    btnPos.on("pointerdown", () => {
      console.log("CLIQUEI NO BOTÃO");

      janela.destroy();
      this.input.enabled = true;

      if (escolha.tipo === "ERRO") {
        console.log("Chamando retornarPecas");
        this.retornarPecas();
      } else {
        this.finalizarPuzzle(true);
      }
    });

    // Efeito visual: Janela surge com um "Pop"
    janela.setScale(0);
    this.tweens.add({
      targets: janela,
      scale: 1,
      duration: 300,
      ease: "Back.easeOut",
    });
  }

  finalizarPuzzle(sucesso) {
    if (sucesso) {
      console.log("Puzzle finalizado com sucesso!");

      // 1. Avisa o WorldScene que o puzzle acabou
      // O WorldScene deve estar ouvindo esse evento para destravar o player
      this.events.emit("PUZZLE_RESOLVIDO");
      this.onEnd(sucesso);
      this.scene.stop();
    }
  }
}

export default Puzzle1Scene;
