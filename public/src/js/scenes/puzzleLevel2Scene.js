class PuzzleLevel2Scene extends Phaser.Scene {
  constructor() {
      super({
        key: "PuzzleLevel2Scene"
      });
  }

  init(data) {
    // Configuração inicial
    this.CX     = 450;
    this.CY     = 250;

    this.onEnd  = data.onEnd || null;
    this.npc = data.npc || null;
    this.puzzles = data.data;
    this.currentPuzzleIndex = 0;
    this.currentPieceIndex = 0;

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

    this.escKey = this.input.keyboard.addKey('ESC');
    this.score = 0;
  }

  preload() {
    // Sons de feedback e música
    this.load.audio('positiveFeedback', './assets/audio/large_positive_feedback.mp3');
    this.load.audio('negativeFeedback', './assets/audio/negative_feedback.mp3');
    this.load.audio('puzzleMusic', './assets/audio/puzzle.mp3');
  }

  create() {
    // Overlay semi-transparente
    this.add.rectangle(0, 0, 900, 500, 0x000000, 0.88).setOrigin(0).setScrollFactor(0);
  
    const CX = this.CX;
    const CY = this.CY;

    // Separador visual
    const div = this.add.graphics().setScrollFactor(0);
    div.fillStyle(0x6e6bc6, 0.4);
    div.fillRect(CX - 200, CY - 190, 400, 1);

    // Situação
    this.add.text(CX, CY - 210, "Situação: ", {
      ...this.HUD_SM, fill: '#aaaaaa'
    }).setOrigin(0.5).setScrollFactor(0);

    this.situationText = this.add.text(CX, CY - 135, this.puzzles[this.currentPuzzleIndex].situation, {
      ...this.HUD, fill: '#ffff00', align: 'center',
      wordWrap: { width: 580 }
    }).setOrigin(0.5).setScrollFactor(0);

    this.createDropZones();
    this.createCurrentPiece();
    this.configureInput();

    // Sons
    this.positiveFeedback = this.sound.add('positiveFeedback', { volume: 0.6 });
    this.negativeFeedback = this.sound.add('negativeFeedback', { volume: 0.9 });

    // Música do puzzle
    const bgMusic = this.registry.get('bgMusic');
    if (bgMusic && bgMusic.isPlaying) {
      bgMusic.pause();
    }
    this.musicPuzzle = this.sound.add('puzzleMusic', { loop: true, volume: 0.7 });
    if (!this.registry.get('musicOff')) {
      this.musicPuzzle.play();
    }
  }

  update() {  
    // ESC para sair
    if (Phaser.Input.Keyboard.JustDown(this.escKey)) {
      if (!this.registry.get('musicOff')) {
        this.musicPuzzle.stop();
      }
      this.scene.stop();
      this.scene.wake('World');
    }
  }

  createDropZones() {
    const CX = this.CX;
    const CY = this.CY;
    const SLOT_Y = CY - 10;

    // Limpa zonas antigas
    if (this.leftLabel) this.leftLabel.destroy();
    if (this.rightLabel) this.rightLabel.destroy();
    if (this.slotGfxLeft) this.slotGfxLeft.destroy();
    if (this.slotGfxRight) this.slotGfxRight.destroy();
    if (this.slotLeft) this.slotLeft.destroy();
    if (this.slotRight) this.slotRight.destroy();

    // Extrai opções do puzzle atual
    const currentPuzzle = this.puzzles[this.currentPuzzleIndex];
    const optionsList = currentPuzzle.opcoes || currentPuzzle.cards;
    
    // Pega os 2 tipos de categorias
    const types = [...new Set(optionsList.map(option => option.type))];
    const typeLeft = types[0] || "ESQUERDA";
    const typeRight = types[1] || "DIREITA";

    const formatOption = (type) => {
        if (type === "SENSIVEIS") return "DADOS SENSÍVEIS";
        if (type === "COMUNS") return "DADOS COMUNS";
        if (type === "LIMPOS") return "DADOS LIMPOS";
        if (type === "RUIDOSOS") return "DADOS RUIDOSOS";
        if (type === "NLP_RESOLVE_BEM") return "RESOLVE BEM";
        if (type === "NLP_TEM_DIFICULDADE") return "TEM DIFICULDADE";
        return type.replace(/_/g, " ");
    };

    // Zona esquerda
    this.add.text(CX - 240, SLOT_Y - 50, formatOption(typeLeft), { ...this.HUD_SM, fill: '#66ccff' }).setOrigin(0.5);
    this.leftLabel = this.add.text(CX - 240, SLOT_Y - 50, formatOption(typeLeft), { ...this.HUD_SM, fill: '#66ccff' }).setOrigin(0.5);
    this.slotGfxLeft = this.add.graphics();
    this._drawSlot(this.slotGfxLeft, CX - 240, SLOT_Y + 20, false);
    
    this.slotLeft = this.add.rectangle(CX - 240, SLOT_Y + 20, 240, 90, 0x000000, 0).setInteractive({ dropZone: true });
    this.slotLeft.setData("typeZone", typeLeft);

    // Zona direita
    this.add.text(CX + 240, SLOT_Y - 50, formatOption(typeRight), { ...this.HUD_SM, fill: '#ff6666' }).setOrigin(0.5);
    this.rightLabel = this.add.text(CX + 240, SLOT_Y - 50, formatOption(typeRight), { ...this.HUD_SM, fill: '#ff6666' }).setOrigin(0.5);
    this.slotGfxRight = this.add.graphics();
    this._drawSlot(this.slotGfxRight, CX + 240, SLOT_Y + 20, false);
    
    this.slotRight = this.add.rectangle(CX + 240, SLOT_Y + 20, 240, 90, 0x000000, 0).setInteractive({ dropZone: true });
    this.slotRight.setData("typeZone", typeRight);
  }

  _drawSlot(gfx, x, y, active) {
    // Desenha slot com cor ativa/inativa
    gfx.clear();
    const color = active ? 0x6e6bc6 : 0x333355;
    gfx.fillStyle(color, active ? 0.8 : 0.4);
    gfx.fillRect(x - 140, y - 50, 280, 2); // Top
    gfx.fillRect(x - 140, y + 48, 280, 2); // Bottom
    gfx.fillRect(x - 140, y - 50, 2,  100); // Left
    gfx.fillRect(x + 138, y - 50, 2,  100); // Right
  }

  createCurrentPiece() {
    // Cria peça draggable atual
    const CX = this.CX;
    const PIECE_Y = this.CY + 120;

    // Pega opção atual
    const currentPuzzle = this.puzzles[this.currentPuzzleIndex];
    const optionsList = currentPuzzle.opcoes || currentPuzzle.cards;
    const currentOption = optionsList[this.currentPieceIndex];

    this.currentPiece = this.add.container(CX, PIECE_Y);
    this.currentPiece.setData("startX", CX);
    this.currentPiece.setData("startY", PIECE_Y);
    this.currentPiece.setData("id", currentOption.id);
    this.currentPiece.setData("correctType", currentOption.type);

    const gfx = this.add.graphics();
    this._drawPieceUnderline(gfx, false);

    const hitArea = this.add.rectangle(0, 0, 260, 90, 0x000000, 0).setInteractive({ draggable: true, useHandCursor: true });

    const label = this.add.text(0, -6, currentOption.label, {
      ...this.HUD, align: 'center', wordWrap: { width: 270 }
    }).setOrigin(0.5);

    // Hover effects
    hitArea.on("pointerover", () => {
      this._drawPieceUnderline(gfx, true);
      label.setColor('#ffff00');
      this.currentPiece.setScale(1.05);
    });
    hitArea.on("pointerout", () => {
      this._drawPieceUnderline(gfx, false);
      label.setColor('#ffffff');
      this.currentPiece.setScale(1);
    });

    this.currentPiece.add([gfx, hitArea, label]);
  }

  _drawPieceUnderline(gfx, hover) {
    // Underline da peça
    gfx.clear();
    gfx.fillStyle(hover ? 0xffff00 : 0x6e6bc6, hover ? 0.9 : 0.5);
    gfx.fillRect(-110, 30, 220, 2);
  }

  configureInput() {
    // Drag start
    this.input.on("dragstart", (pointer, gameObject) => {
      const c = gameObject.parentContainer;
      c.dragOffsetX = pointer.x - c.x;
      c.dragOffsetY = pointer.y - c.y;
      c.setDepth(10);
    });
    
    // Drag movement
    this.input.on("drag", (pointer, gameObject) => {
      const c = gameObject.parentContainer;
      c.x = pointer.x - c.dragOffsetX;
      c.y = pointer.y - c.dragOffsetY;
    });

    // Hover nas zonas
    this.input.on("dragenter", (pointer, gameObject, dropZone) => {
      if(dropZone.getData("typeZone") === "SENSIVEIS") this._drawSlot(this.slotGfxLeft, this.CX - 240, this.CY + 10, true);
      if(dropZone.getData("typeZone") === "COMUNS")    this._drawSlot(this.slotGfxRight, this.CX + 240, this.CY + 10, true);
      if(dropZone === this.slotLeft)  this._drawSlot(this.slotGfxLeft, this.CX - 240, this.CY + 10, true);
      if(dropZone === this.slotRight) this._drawSlot(this.slotGfxRight, this.CX + 240, this.CY + 10, true);
    });

    this.input.on("dragleave", (pointer, gameObject, dropZone) => {
      if(dropZone.getData("typeZone") === "SENSIVEIS") this._drawSlot(this.slotGfxLeft, this.CX - 240, this.CY + 10, false);
      if(dropZone.getData("typeZone") === "COMUNS")    this._drawSlot(this.slotGfxRight, this.CX + 240, this.CY + 10, false);
      if(dropZone === this.slotLeft)  this._drawSlot(this.slotGfxLeft, this.CX - 240, this.CY + 10, false);
      if(dropZone === this.slotRight) this._drawSlot(this.slotGfxRight, this.CX + 240, this.CY + 10, false);
    });

    // Drop na zona
    this.input.on("drop", (pointer, gameObject, dropZone) => {
      const container = gameObject.parentContainer;
      
      this._drawSlot(this.slotGfxLeft, this.CX - 240, this.CY + 10, false);
      this._drawSlot(this.slotGfxRight, this.CX + 240, this.CY + 10, false);

      container.x = dropZone.x;
      container.y = dropZone.y;
      container.setDepth(0);
      
      // Verifica se acertou
      const typeOfPiece = container.getData("correctType");
      const typeOfSlot = dropZone.getData("typeZone");
      
      const IsCorrect = (typeOfPiece === typeOfSlot);
      if(IsCorrect && !this.npc.won[this.currentPieceIndex]) {
        // this.registry.set('score', this.registry.get("score")+1)
        this.score += 1;
        this.npc.won[this.currentPieceIndex] = 1
      }
      
      const currentPuzzle = this.puzzles[this.currentPuzzleIndex];
      const optionsList = currentPuzzle.opcoes || currentPuzzle.cards;
      const optionComplete = optionsList[this.currentPieceIndex];

      this.showFeedback(optionComplete, IsCorrect);
    });

    // Drag end sem drop    
    this.input.on("dragend", (pointer, gameObject, dropped) => {
      if (!dropped) {
        gameObject.parentContainer.setDepth(0);
        this.returnPiece();
      }
    });
  }

  returnPiece() {
    // Anima peça voltando ao lugar
    if (this.currentPiece) {
        this.tweens.add({
            targets: this.currentPiece,
            x: this.currentPiece.getData("startX"),
            y: this.currentPiece.getData("startY"),
            duration: 500, ease: "Cubic.easeOut"
        });
    }
  }

  showFeedback(choice, IsCorrect) {
    // Cor e áudio de feedback
    const corTxt = IsCorrect ? "#00ff88" : "#ff4444";
    const title = IsCorrect ? "CORRETO" : "ERRO";
    const textFeedback = IsCorrect ? choice.feedback.correct : choice.feedback.error;

    if (!this.registry.get('soundOff')) {
      if (textFeedback == choice.feedback.correct) {
        this.positiveFeedback.play();
      } else {
        this.negativeFeedback.play();
      }
    }

    // Janela de feedback
    const windowContainer = this.add.container(450, 250).setDepth(1000).setScrollFactor(0);

    const bg = this.add.rectangle(0, 0, 420, 220, 0x000000, 0.95);
    windowContainer.add(bg);

    // Linha decorativa
    const topGfx = this.add.graphics();
    topGfx.fillStyle(parseInt(corTxt.replace('#', '0x')), 0.8);
    topGfx.fillRect(-210, -110, 420, 2);
    windowContainer.add(topGfx);

    // Tipo de resposta
    windowContainer.add(this.add.text(0, -88, title, {
      ...this.HUD_SM, fill: corTxt
    }).setOrigin(0.5));

    // Mensagem de feedback
    windowContainer.add(this.add.text(0, -18, textFeedback, {
      ...this.HUD, fill: '#ffffff', align: 'center',
      wordWrap: { width: 370 }
    }).setOrigin(0.5));

    // Botão
    const labelButton = IsCorrect ? "Continuar" : "Tentar Novamente";
    const btnTxt = this.add.text(0, 80, labelButton, {
      ...this.HUD_SM, fill: '#666666'
    }).setOrigin(0.5).setInteractive({ useHandCursor: true });

    btnTxt.on("pointerover", () => btnTxt.setColor(corTxt));
    btnTxt.on("pointerout",  () => btnTxt.setColor('#666666'));
    
    btnTxt.on("pointerdown", () => {
      windowContainer.destroy();
      this.input.enabled = true;

      if (!IsCorrect) {
        this.returnPiece();
        return;
      }
      
      // Próxima peça
      this.currentPiece.destroy();
      this.currentPieceIndex++;

      const currentPuzzle = this.puzzles[this.currentPuzzleIndex];
      const optionsList = currentPuzzle.opcoes || currentPuzzle.cards;

      if (this.currentPieceIndex < optionsList.length) {
          // Próxima opção
          this.createCurrentPiece();
      } else if (this.currentPuzzleIndex < this.puzzles.length - 1) {
          // Próximo puzzle
          this.currentPuzzleIndex++;
          this.currentPieceIndex = 0;
          this.refreshSituation();
          this.createDropZones();
          this.createCurrentPiece();
      } else {
          // Fim
          this.finishPuzzle(true);
      }
    }
    );

    windowContainer.add(btnTxt);
    windowContainer.setScale(0);
    this.tweens.add({ targets: windowContainer, scale: 1, duration: 250, ease: "Back.easeOut" });
  }

  finishPuzzle(success) {
    // Finaliza o puzzle
    if (success) {
      if (!this.registry.get('musicOff')) {
        this.musicPuzzle.stop();
      }
      this.events.emit("PUZZLE_RESOLVIDO");
      if (typeof this.onEnd === 'function') {
        this.onEnd(success);
      }
      this.registry.set('score', this.registry.get("score")+this.score)
      this.scene.stop();
    }
  }

  refreshSituation() {
    // Atualiza texto da situação para o puzzle atual
    if (this.situationText) {
      this.situationText.setText(this.puzzles[this.currentPuzzleIndex].situation);
    }
  }
}

export default PuzzleLevel2Scene