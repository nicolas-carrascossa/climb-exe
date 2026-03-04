class Puzzle1Scene extends Phaser.Scene {
  constructor() {
    super({ key: "Puzzle1Scene" });
  }

  init(data) {
    // Recebe os dados do World.js
    this.dados = {
      situacao: "Um candidato envia um currículo com informações incompletas.",
      opcoes: [
          {
          id: 1,
          label: "Solicitar informações",
          tipo: "CORRETO",
          feedback: "Boa decisão. O sistema tenta obter mais dados",
          },
          {
          id: 2,
          label: "Rejeitar automaticamente",
          tipo: "RIGIDO",
          feedback: "Essa decisão funciona, mas pode eliminar bons candidatos",
          },
          {
          id: 3,
          label: "Aprovar mesmo assim",
          tipo: "ERRO",
          feedback: "O sistema toma uma decisão sem informações suficientes",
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
