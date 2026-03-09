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
    this.onEnd  = data.onEnd || null;
    this.CX     = 450; // ← 900 / 2
    this.CY     = 250;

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

    this.add.text(CX, CY - 148, this.dados.situacao, {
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
    this.criarPecas();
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

  criarPecas() {
    const CX      = this.CX;
    const PIECE_Y = this.CY + 95;
    const gap     = 220;
    const total   = this.opcoes.length;
    const startX  = CX - gap * (total - 1) / 2;

    this.opcoes.forEach((opcao, index) => {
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
      const escolha = this.opcoes.find(o => o.id === container.getData("id"));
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
    if (escolha.tipo === "CORRETO")     this.registry.set('score', this.registry.get('score') + 10);
    else if (escolha.tipo === "RIGIDO") this.registry.set('score', this.registry.get('score') + 5);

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
      if (escolha.tipo === "ERRO") this.retornarPecas();
      else this.finalizarPuzzle(true);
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
}

export default Puzzle1Scene;