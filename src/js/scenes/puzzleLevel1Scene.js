class PuzzleLevel1Scene extends Phaser.Scene {
  constructor() {
    super({ key: "PuzzleLevel1Scene" });
  }

  init(data) {
    // this.dados = [
    //     {
    //         situacao: "O diretor quer processar um volume gigante de dados de uma vez só. Qual hardware é mais indicado para dar essa velocidade?",
    //         opcoes: [
    //             {
    //             id: 3,
    //             label: "HD Externo.",
    //             tipo: "ERRO",
    //             feedback: "Incorreto. O HD apenas armazena os dados, ele não ajuda na velocidade do processamento do modelo",
    //             },
    //             {
    //             id: 1,
    //             label: "GPU / Processadores Gráficos.",
    //             tipo: "CORRETO",
    //             feedback: "Correta!",
    //             },
    //             {
    //             id: 2,
    //             label: "Memória RAM Comum.",
    //             tipo: "RIGIDO",
    //             feedback: "Ajuda, mas não é o motor principal. Para IA de alto desempenho, precisamos de processamento paralelo via GPU.",
    //             },
    //         ],
    //     },
    //     {
    //         situacao: "Temos milhões de linhas de dados para analisar em segundos. Qual a melhor técnica para o sistema não travar?",
    //         opcoes: [
    //             {
    //             id: 3,
    //             label: "Processamento Manual.",
    //             tipo: "ERRO",
    //             feedback: "Péssimo! Se você apaga os dados, a IA não tem o que analisar. Perdemos informação.",
    //             },
    //             {
    //             id: 2,
    //             label: "Dividir em Partes.",
    //             tipo: "RIGIDO",
    //             feedback: "Muito lento. Fazer uma coisa de cada vez faria o sistema demorar horas para terminar.",
    //             },
    //             {
    //             id: 1,
    //             label: "Processamento Paralelo.",
    //             tipo: "CORRETO",
    //             feedback: "Boa! Dividir o trabalho entre vários núcleos de processamento é o que garante a velocidade que o chefe quer.",
    //             },
    //         ],
    //     }
    // ];
    this.onEnd  = data.onEnd || null;
    this.CX     = 450; // ← 900 / 2
    this.CY     = 250;
    this.level = 0;
    this.situationText = null;
    this.npc = data.npc || null;
    this.dados = data.dados; // Dados do puzzle para passar adiante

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
  }

  create() {
    console.log('PuzzleLevel1Scene criada com dados:', this.dados);
    const CX = this.CX;
    const CY = this.CY;

    // ── Overlay ───────────────────────────────────
    this.add.rectangle(0, 0, 900, 500, 0x000000, 0.88).setOrigin(0).setScrollFactor(0); // ← 900

    // ── Title ─────────────────────────────────────
    this.add.text(CX, CY - 210, "DECISÃO DE CONTRATAÇÃO", {
      ...this.HUD_LG
    }).setOrigin(0.5).setScrollFactor(0);

    // divider
    const div = this.add.graphics().setScrollFactor(0);
    div.fillStyle(0x6e6bc6, 0.4);
    div.fillRect(CX - 200, CY - 190, 400, 1);

    // ── Situation ─────────────────────────────────
    this.add.text(CX, CY - 175, "Situação :", {
      ...this.HUD_SM, fill: '#aaaaaa'
    }).setOrigin(0.5).setScrollFactor(0);

    this.situationText = this.add.text(CX, CY - 148, this.dados[this.level].situacao, {
      ...this.HUD, fill: '#ffff00', align: 'center',
      wordWrap: { width: 580 }
    }).setOrigin(0.5).setScrollFactor(0);

    // ── Instruction ───────────────────────────────
    this.add.text(CX, CY - 80, "arraste a melhor conduta", {
      ...this.HUD_SM, fill: '#666666'
    }).setOrigin(0.5).setScrollFactor(0);

    // ── Drop slot ─────────────────────────────────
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

    // ── Pieces ────────────────────────────────────
    this.pecasParaReset = [];
    this.criarPecas(this.level);
    this.configurarInput();
  }

  _drawSlot(active) {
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

  criarPecas(level) {
    console.log(this.npc.won1, this.npc.won2);
    const CX      = this.CX;
    const PIECE_Y = this.CY + 95;
    const gap     = 220;
    const total   = this.dados[level].opcoes.length;
    const startX  = CX - gap * (total - 1) / 2;

    this.dados[level].opcoes.forEach((opcao, index) => {
      const xPos = startX + index * gap;

      const container = this.add.container(xPos, PIECE_Y);
      container.setScrollFactor(0);
      container.setData("startX", xPos);
      container.setData("startY", PIECE_Y);

      const gfx = this.add.graphics();
      this._drawPieceUnderline(gfx, false);

      const hitArea = this.add.rectangle(0, 0, 190, 70, 0x000000, 0)
        .setInteractive({ draggable: true, useHandCursor: true });

      const label = this.add.text(0, -6, opcao.label, {
        ...this.HUD, align: 'center', wordWrap: { width: 170 }
      }).setOrigin(0.5);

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
      container.setData("id", opcao.id);
      this.pecasParaReset.push(container);
    });
  }

  _drawPieceUnderline(gfx, hover) {
    gfx.clear();
    gfx.fillStyle(hover ? 0xffff00 : 0x6e6bc6, hover ? 0.9 : 0.5);
    gfx.fillRect(-85, 28, 170, 2);
  }

  configurarInput() {
    this.input.on("dragstart", (pointer, gameObject) => {
      const c = gameObject.parentContainer;
      c.dragOffsetX = pointer.x - c.x;
      c.dragOffsetY = pointer.y - c.y;
      c.setDepth(10);
    });

    this.input.on("drag", (pointer, gameObject) => {
      const c = gameObject.parentContainer;
      c.x = pointer.x - c.dragOffsetX;
      c.y = pointer.y - c.dragOffsetY;
    });

    this.input.on("dragenter", () => {
      this._drawSlot(true);
      this.slotLabel.setColor('#6e6bc6');
    });

    this.input.on("dragleave", () => {
      this._drawSlot(false);
      this.slotLabel.setColor('#333333');
    });

    this.input.on("drop", (pointer, gameObject, dropZone) => {
      const container = gameObject.parentContainer;
      const escolha = this.dados[this.level].opcoes.find(o => o.id === container.getData("id"));
      container.x = dropZone.x;
      container.y = dropZone.y;
      container.setDepth(0);
      this._drawSlot(false);
      this.slotLabel.setColor('#333333');
      this.mostrarFeedback(escolha);
    });

    this.input.on("dragend", (pointer, gameObject, dropped) => {
      if (!dropped) {
        gameObject.parentContainer.setDepth(0);
        this.retornarPecas();
      }
    });
  }

  retornarPecas() {
    this.pecasParaReset.forEach(c => {
      this.tweens.add({
        targets: c,
        x: c.getData("startX"),
        y: c.getData("startY"),
        duration: 500, ease: "Cubic.easeOut"
      });
    });
  }

  mostrarFeedback(escolha) {
    if (escolha.tipo === "CORRETO") {
        if (this.level === 0) {
          if (this.npc.won1 === 0) {
            this.npc.won1 = 10; // Marca que o jogador venceu o primeiro puzzle com esse NPC
            this.registry.set('score', this.registry.get('score') + 10);
          } else if (this.npc.won1 === 5) {
            this.npc.won1 += 5;
            this.registry.set('score', this.registry.get('score') + 5);
          }
        } else if (this.level === 1) {
            if (this.npc.won2 === 0) {
              this.npc.won2 = 10; // Marca que o jogador venceu o segundo puzzle com esse NPC
              this.registry.set('score', this.registry.get('score') + 10);
            } else if (this.npc.won2 === 5) {
              this.npc.won2 += 5;
              this.registry.set('score', this.registry.get('score') + 5);
            }
        }
    } else if (escolha.tipo === "RIGIDO") {
        this.registry.set('score', this.registry.get('score') + 5);
        if (this.level === 0) {
          if (this.npc.won1 === 0) {
            this.npc.won1 = 10; // Marca que o jogador venceu o primeiro puzzle com esse NPC
            this.registry.set('score', this.registry.get('score') + 10);
          } else if (this.npc.won1 === 5) {
            this.npc.won1 += 5;
            this.registry.set('score', this.registry.get('score') + 5);
          }
        } else if (this.level === 1) {
            this.npc.won2 += this.npc.won2 === 0 ? 5 : 0; // Marca que o jogador venceu o segundo puzzle com esse NPC
        }
    }

    const corTxt = escolha.tipo === "CORRETO" ? "#00ff88"
                 : escolha.tipo === "RIGIDO"  ? "#ffff00"
                 : "#ff4444";

    const janela = this.add.container(450, 250).setDepth(1000).setScrollFactor(0); // ← 450, 250

    const bg = this.add.rectangle(0, 0, 420, 200, 0x000000, 0.92);
    janela.add(bg);

    const topGfx = this.add.graphics();
    topGfx.fillStyle(parseInt(corTxt.replace('#', '0x')), 0.8);
    topGfx.fillRect(-210, -100, 420, 2);
    janela.add(topGfx);

    janela.add(this.add.text(0, -78, escolha.tipo, {
      ...this.HUD_SM, fill: corTxt
    }).setOrigin(0.5));

    janela.add(this.add.text(0, -18, escolha.feedback, {
      ...this.HUD, fill: '#ffffff', align: 'center',
      wordWrap: { width: 370 }
    }).setOrigin(0.5));

    const labelBotao = escolha.tipo === "ERRO" ? "Tentar Novamente" : "Continuar";
    const btnTxt = this.add.text(0, 68, labelBotao, {
      ...this.HUD_SM, fill: '#666666'
    }).setOrigin(0.5).setInteractive({ useHandCursor: true });

    btnTxt.on("pointerover", () => btnTxt.setColor(corTxt));
    btnTxt.on("pointerout",  () => btnTxt.setColor('#666666'));
    btnTxt.on("pointerdown", () => {
      janela.destroy();
      this.input.enabled = true;
      if (escolha.tipo === "ERRO") {
        this.retornarPecas();
      } else if (this.level < this.dados.length - 1) {
        this.level++;
        this.pecasParaReset.forEach(c => c.destroy());
        this.pecasParaReset = [];
        this.refreshSituation();
        this.criarPecas(this.level);
      } else {
        this.finalizarPuzzle(true);
      }
    });

    janela.add(btnTxt);

    janela.setScale(0);
    this.tweens.add({ targets: janela, scale: 1, duration: 250, ease: "Back.easeOut" });
  }

  finalizarPuzzle(sucesso) {
    if (sucesso) {
      this.events.emit("PUZZLE_RESOLVIDO");
      this.onEnd(sucesso);
      this.scene.stop();
    }
  }

  refreshSituation() {
        if (this.situationText) {
            this.situationText.setText(this.dados[this.level].situacao);
        }
    }
}

export default PuzzleLevel1Scene;