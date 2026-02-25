class Puzzle1Scene extends Phaser.Scene {
  constructor() {
    super({ key: "Puzzle1Scene" });
  }

  init(data) {
    // Recebe os dados do World.js ou do sistema de diálogo
    this.dados = data;
    this.respostaCorreta = data.respostaCorreta;
    this.opcoes = data.opcoes;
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
    this.criarPecas();

    // 4. Configurar os Eventos Globais de Input (Drag and Drop)
    this.configurarInput();
  }

  criarAlvo() {
    // Criamos uma zona de drop centralizada no topo
    this.slot = this.add.rectangle(450, 150, 150, 80, 0xffffff, 0.2);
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
      const xPos = 300 + index * 300; // Distribui horizontalmente
      const yPos = 400;

      // Criamos um Container para que o texto e o fundo se movam juntos
      const containerPeca = this.add.container(xPos, yPos);

      // Fundo da peça (o que será clicável)
      const fundo = this.add
        .rectangle(0, 0, 140, 60, 0x6666ff)
        .setStrokeStyle(2, 0xffffff)
        .setInteractive({ draggable: true });

      // Texto da peça
      const label = this.add
        .text(0, 0, opcao.label, {
          fontSize: "18px",
          color: "#ffffff",
        })
        .setOrigin(0.5);

      containerPeca.add([fundo, label]);

      // Guardamos o ID da opção no container para validação posterior
      containerPeca.setData("id", opcao.id);
    });
  }

  configurarInput() {
    // Salva a posição inicial no dragStart
    this.input.on("dragstart", (pointer, gameObject) => {
      const container = gameObject.parentContainer;

      container.startX = container.x;
      container.startY = container.y;

      // offset entre o mouse e o container
      container.dragOffsetX = pointer.x - container.x;
      container.dragOffsetY = pointer.y - container.y;
    });

    // Evento disparado enquanto o objeto é arrastado
    this.input.on("drag", (pointer, gameObject) => {
      const container = gameObject.parentContainer;

      container.x = pointer.x - container.dragOffsetX;
      container.y = pointer.y - container.dragOffsetY;
    });

    // Evento disparado quando o objeto entra na zona de drop (feedback visual)
    this.input.on("dragenter", (pointer, gameObject, dropZone) => {
      dropZone.setFillStyle(0x00ff00, 0.3); // Fica verde
    });

    // Evento disparado quando o objeto sai da zona de drop sem soltar
    this.input.on("dragleave", (pointer, gameObject, dropZone) => {
      dropZone.setFillStyle(0xffffff, 0.2); // Volta ao normal
    });

    // Evento de Drop (Soltar) - Onde a mágica acontece
    this.input.on("drop", (pointer, gameObject, dropZone) => {
      const container = gameObject.parentContainer;
      const idEscolhido = container.getData("id");

      if (idEscolhido === this.respostaCorreta) {
        // CASO ACERTOU
        container.x = dropZone.x;
        container.y = dropZone.y;
        gameObject.disableInteractive(); // Impede de arrastar de novo
        this.finalizarPuzzle(true);
      } else {
        // CASO ERROU
        this.retornarPeca(gameObject);
        dropZone.setFillStyle(0xff0000, 0.3); // Feedback vermelho rápido
      }
    });

    // Se soltar fora de qualquer zona, retorna à posição original
    this.input.on("dragend", (pointer, gameObject, dropped) => {
      if (!dropped) {
        this.retornarPeca(gameObject);
      }
    });
  }

  retornarPeca(gameObject) {
    const container = gameObject.parentContainer;

    this.tweens.add({
      targets: container,
      x: container.startX,
      y: container.startY,
      duration: 300,
      ease: "Power2",
    });
  }

  finalizarPuzzle(ganhou) {
    if (ganhou) {
      this.add
        .text(450, 250, "SISTEMA RESTAURADO", {
          fontSize: "32px",
          backgroundColor: "#00ff00",
          padding: { x: 10, y: 5 },
        })
        .setOrigin(0.5);

      // Espera 1.5 segundos e fecha a cena
      this.time.delayedCall(1500, () => {
        this.events.emit("PUZZLE_RESOLVIDO"); // Avisa o World.js
        this.scene.stop();
        this.scene.resume("World");
      });
    }
  }
}

export default Puzzle1Scene;
