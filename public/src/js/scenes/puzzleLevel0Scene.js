class PuzzleLevel0Scene extends Phaser.Scene {
  constructor() {
    super({ key: "PuzzleLevel0Scene" });
  }

  init(data) {
    // Dados do puzzle
    this.data = {
      situation: "Um candidato envia um currículo com informações incompletas.",
      options: [
        { id: 1, label: "Solicitar\nInformações",    type: "CORRETO", feedback: "Boa decisão. O sistema tenta obter mais dados." },
        { id: 2, label: "Rejeitar\nAutomaticamente", type: "RIGIDO",  feedback: "Essa decisão funciona, mas pode eliminar bons candidatos." },
        { id: 3, label: "Aprovar\nMesmo Assim",      type: "ERRO",    feedback: "O sistema toma uma decisão sem informações suficientes." },
      ],
    };
    this.options = this.data.options;
    this.onEnd  = data.onEnd || null;
    this.CX     = 450;
    this.CY     = 250;

    // Estilos de texto
    this.HUD = {
      fontSize: '20px',
      fontFamily: '"Rajdhani", sans-serif',
      fontStyle: 'bold',
      fill: '#ffffff',
      stroke: '#1a0033',
      strokeThickness: 5,
      shadow: { offsetX: 0, offsetY: 0, color: '#6e6bc66a', blur: 10, fill: true }
    };
    this.HUD_SM = { ...this.HUD, fontSize: '15px' };
    this.HUD_LG = { ...this.HUD, fontSize: '26px' };
    this.selected = false;
  }

  preload() {
    // Sons de feedback
    this.load.audio('positiveFeedback', './assets/audio/large_positive_feedback.mp3');
    this.load.audio('negativeFeedback', './assets/audio/negative_feedback.mp3');
    this.load.audio('halfRightFeedback', './assets/audio/half_right_feedback.mp3');
    this.load.audio('puzzleMusic', './assets/audio/puzzle.mp3');
  }

  create() {
    const CX = this.CX;
    const CY = this.CY;

    // Overlay semi-transparente
    this.add.rectangle(0, 0, 900, 500, 0x000000, 0.88).setOrigin(0).setScrollFactor(0);

    // Título
    this.add.text(CX, CY - 210, "DECISÃO DE CONTRATAÇÃO", {
      ...this.HUD_LG
    }).setOrigin(0.5).setScrollFactor(0);

    // Separador
    const div = this.add.graphics().setScrollFactor(0);
    div.fillStyle(0x6e6bc6, 0.4);
    div.fillRect(CX - 200, CY - 190, 400, 1);

    // Situação
    this.add.text(CX, CY - 175, "Situação :", {
      ...this.HUD_SM, fill: '#aaaaaa'
    }).setOrigin(0.5).setScrollFactor(0);

    this.add.text(CX, CY - 142, this.data.situation, {
      ...this.HUD, fill: '#ffff00', align: 'center',
      wordWrap: { width: 580 }
    }).setOrigin(0.5).setScrollFactor(0);

    // Instrução
    this.add.text(CX, CY - 80, "arraste a melhor conduta", {
      ...this.HUD_SM, fill: '#666666'
    }).setOrigin(0.5).setScrollFactor(0);

    // Slot de drop
    const SLOT_Y = CY - 40;
    this.slotGfx = this.add.graphics().setScrollFactor(0);
    this.SLOT_Y = SLOT_Y;
    this._drawSlot(false);

    this.slotLabel = this.add.text(CX, SLOT_Y, "◆", {
      ...this.HUD, fill: '#333333'
    }).setOrigin(0.5).setScrollFactor(0);

    this.slot = this.add.rectangle(CX, SLOT_Y, 240, 60, 0x000000, 0);
    this.slot.setInteractive();
    this.slot.input.dropZone = true;
    this.slot.setScrollFactor(0);

    // Criar peças draggables
    this.piecesReset = [];
    this.createPieces();
    this.configureInput();

    // Sons
    this.positiveFeedback = this.sound.add('positiveFeedback', { volume: 0.6 });
    this.negativeFeedback = this.sound.add('negativeFeedback', { volume: 0.9 });
    this.halfRightFeedback = this.sound.add('halfRightFeedback', { volume: 0.6 });

    // Música do puzzle
    this.musicPuzzle = this.sound.add('puzzleMusic', { loop: true, volume: 0.7 });
    if (!this.registry.get('musicOff')) {
        this.musicPuzzle.play();
    }
  }

  update() {
    // ESC para sair
    if(Phaser.Input.Keyboard.JustDown(this.input.keyboard.addKey('ESC'))) {
      if (!this.registry.get('musicOff')) {
        this.musicPuzzle.stop();
      }
      this.scene.stop();
      this.scene.resume('World');
    }
  }

  _drawSlot(active) {
    // Desenha slot com cor ativa/inativa
    const CX = this.CX;
    const Y  = this.SLOT_Y;
    this.slotGfx.clear();
    const color = active ? 0x6e6bc6 : 0x333355;
    this.slotGfx.fillStyle(color, active ? 0.8 : 0.4);
    this.slotGfx.fillRect(CX - 120, Y - 30, 240, 2);
    this.slotGfx.fillRect(CX - 120, Y + 28, 240, 2);
    this.slotGfx.fillRect(CX - 120, Y - 30, 2,   60);
    this.slotGfx.fillRect(CX + 118,  Y - 30, 2,   60);
  }

  createPieces() {
    // Cria peças draggables
    const CX      = this.CX;
    const PIECE_Y = this.CY + 95;
    const gap     = 220;
    const total   = this.options.length;
    const startX  = CX - gap * (total - 1) / 2;

    this.options.forEach((options, index) => {
      const xPos = startX + index * gap;

      const container = this.add.container(xPos, PIECE_Y);
      container.setScrollFactor(0);
      container.setData("startX", xPos);
      container.setData("startY", PIECE_Y);

      const gfx = this.add.graphics();
      this._drawPieceUnderline(gfx, false);

      const hitArea = this.add.rectangle(0, 0, 190, 70, 0x000000, 0)
        .setInteractive({ draggable: true, useHandCursor: true });

      const label = this.add.text(0, -6, options.label, {
        ...this.HUD, align: 'center', wordWrap: { width: 170 }
      }).setOrigin(0.5);

      // Hover effects
      hitArea.on("pointerover", () => {
        this._drawPieceUnderline(gfx, true);
        label.setColor('#ffff00');
        container.setScale(1.05);
      });
      hitArea.on("pointerout", () => {
        this._drawPieceUnderline(gfx, false);
        label.setColor('#ffffff');
        container.setScale(1);
      });

      container.add([gfx, hitArea, label]);
      container.setData("id", options.id);
      this.piecesReset.push(container);
    });
  }

  _drawPieceUnderline(gfx, hover) {
    // Underline dos rótulos das peças
    gfx.clear();
    gfx.fillStyle(hover ? 0xffff00 : 0x6e6bc6, hover ? 0.9 : 0.5);
    gfx.fillRect(-85, 28, 170, 2);
  }

  configureInput() {
    // Drag start
    this.input.on("dragstart", (pointer, gameObject) => {
      if (this.selected) return;
      const c = gameObject.parentContainer;
      c.dragOffsetX = pointer.x - c.x;
      c.dragOffsetY = pointer.y - c.y;
      c.setDepth(10);
    });

    // Drag movement
    this.input.on("drag", (pointer, gameObject) => {
      if (this.selected) return;
      const c = gameObject.parentContainer;
      c.x = pointer.x - c.dragOffsetX;
      c.y = pointer.y - c.dragOffsetY;
    });

    // Hover no slot
    this.input.on("dragenter", () => {
      if (this.selected) return;
      this._drawSlot(true);
      this.slotLabel.setColor('#6e6bc6');
    });

    this.input.on("dragleave", () => {
      if (this.selected) return;
      this._drawSlot(false);
      this.slotLabel.setColor('#333333');
    });

    // Drop no slot
    this.input.on("drop", (pointer, gameObject, dropZone) => {
      if (this.selected) return;
      this.selected = true;
      const container = gameObject.parentContainer;
      const choice = this.options.find(o => o.id === container.getData("id"));
      container.x = dropZone.x;
      container.y = dropZone.y;
      container.setDepth(0);
      this._drawSlot(false);
      this.slotLabel.setColor('#333333');
      this.showFeedback(choice);
    });

    // Drag end sem drop
    this.input.on("dragend", (pointer, gameObject, dropped) => {
      if (!dropped) {
        gameObject.parentContainer.setDepth(0);
        this.returnPieces();
      }
    });
  }

  returnPieces() {
    // Anima peças voltando ao lugar
    this.piecesReset.forEach(c => {
      this.tweens.add({
        targets: c,
        x: c.getData("startX"),
        y: c.getData("startY"),
        duration: 500, ease: "Cubic.easeOut"
      });
    });
  }

  showFeedback(choice) {
    // Pontuação e áudio
    if (choice.type === "CORRETO") {
      this.registry.set('score', this.registry.get('score') + 10);
      if (!this.registry.get('soundOff')) this.positiveFeedback.play();      
    } else if (choice.type === "RIGIDO") {
      this.registry.set('score', this.registry.get('score') + 5);
      if (!this.registry.get('soundOff')) this.halfRightFeedback.play(); 
    } else {
      if (!this.registry.get('soundOff')) this.negativeFeedback.play();
    }

    // Janela de feedback
    const colorTxt = choice.type === "CORRETO" ? "#00ff88"
                 : choice.type === "RIGIDO"  ? "#ffff00"
                 : "#ff4444";

    const window = this.add.container(450, 250).setDepth(1000).setScrollFactor(0);

    const bg = this.add.rectangle(0, 0, 420, 200, 0x000000, 0.92);
    window.add(bg);

    // Linha decorativa
    const topGfx = this.add.graphics();
    topGfx.fillStyle(parseInt(colorTxt.replace('#', '0x')), 0.8);
    topGfx.fillRect(-210, -100, 420, 2);
    window.add(topGfx);

    // Tipo de resposta
    window.add(this.add.text(0, -78, choice.type, {
      ...this.HUD_SM, fill: colorTxt
    }).setOrigin(0.5));

    // Mensagem de feedback
    window.add(this.add.text(0, -18, choice.feedback, {
      ...this.HUD, fill: '#ffffff', align: 'center',
      wordWrap: { width: 370 }
    }).setOrigin(0.5));

    // Botão
    const labelButton = choice.type === "ERRO" ? "Tentar Novamente" : "Continuar";
    const btnTxt = this.add.text(0, 68, labelButton, {
      ...this.HUD_SM, fill: '#666666'
    }).setOrigin(0.5).setInteractive({ useHandCursor: true });

    btnTxt.on("pointerover", () => btnTxt.setColor(colorTxt));
    btnTxt.on("pointerout",  () => btnTxt.setColor('#666666'));
    btnTxt.on("pointerdown", () => {
      window.destroy();
      this.input.enabled = true;
      if (choice.type === "ERRO") {
        this.selected = false;
        this.returnPieces();
      } else {
        this.finishPuzzle(true);
      }
    });

    window.add(btnTxt);

    // Animação de aparecimento
    window.setScale(0);
    this.tweens.add({ targets: window, scale: 1, duration: 250, ease: "Back.easeOut" });
  }

  finishPuzzle(success) {
    // Finaliza o puzzle
    if (success) {
      if (!this.registry.get('musicOff')) {
        this.musicPuzzle.stop();
      }
      this.events.emit("PUZZLE_RESOLVIDO");
      this.onEnd(success);
      this.scene.stop();
    }
  }
}

export default PuzzleLevel0Scene;