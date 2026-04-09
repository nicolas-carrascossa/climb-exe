const DIALOG_FONT = '"Courier New", monospace';

// Dimensões do jogo
const GAME_W = 800;
const GAME_H = 500;

// Caixa de diálogo centralizada e na parte inferior
const BW = 752;
const BH = 160;
const BX = (GAME_W - BW) / 2;
const BY = GAME_H - BH - 20;


class DialogScene extends Phaser.Scene {
  constructor() { super({ key: 'DialogScene' }); }


  init(data) {
    // Dados do diálogo
    this.DIALOG          = data.dialog;
    this.onEnd           = data.onEnd || null;
    this.playerName      = 'PLAYER';
    this.dialogIndex     = 0;
    this.isTyping        = false;
    this.typeTimer       = null;
    this.inputMode       = false;
    this.currentFullText = '';
    this.puzzle          = data.puzzle;
    this.npc             = data.npc || null;
  }


  create() {
    this.playerName = this.registry.get('playerName', 'PLAYER');
    this.input.keyboard.disableGlobalCapture();

    // Input secreto para nome do jogador
    this.domInput = document.createElement('input');
    Object.assign(this.domInput.style, {
      position: 'absolute', opacity: '0', pointerEvents: 'none', top: '0', left: '0'
    });
    this.domInput.maxLength = 12;
    document.body.appendChild(this.domInput);
   
    this._buildUI();
    this._showDialog(0);
    
    // Controle de entrada (Enter, Espaço e clique)
    this.input.keyboard.on('keydown-ENTER', () => {
      if (this.inputMode) { this._confirmName(); return; }
      if (this.isTyping)  { this._skipType(); return; }
      if (this.dialogIndex == this.DIALOG.length-1) {
        this.scene.stop();
        if(!this.puzzle || !this.npc) {
          this.scene.resume("World");
        } else {
          this.scene.launch(`PuzzleLevel${this.registry.get('role_index')}Scene`, {
            onEnd: this.onEnd,
            npc: this.npc,
            data: this.puzzle
          });
        }
      }
      this._nextDialog();
    });
    this.input.keyboard.on('keydown-SPACE', () => {
      if (this.inputMode) { this._confirmName(); return; }
      if (this.isTyping)  { this._skipType(); return; }
      if (this.dialogIndex == this.DIALOG.length-1) {
        this.scene.stop();
        if(!this.puzzle && !this.npc) {
          this.scene.wake("World");
        } else {
          this.scene.launch(`PuzzleLevel${this.registry.get('role_index')}Scene`, {
            onEnd: this.onEnd,
            npc: this.npc,
            data: this.puzzle
          });
        }
      }
      this._nextDialog();
    });
    this.input.on('pointerdown', () => {
      if (this.inputMode) { this._confirmName(); return; }
      if (this.isTyping)  { this._skipType(); return; }
      if (this.dialogIndex == this.DIALOG.length-1) {
        this.scene.stop();
        if(!this.puzzle && !this.npc) {
          this.scene.wake("World");
        } else {
          this.scene.launch(`PuzzleLevel${this.registry.get('role_index')}Scene`, {
            onEnd: this.onEnd,
            npc: this.npc,
            data: this.puzzle
          });
        }
      }
      this._nextDialog();
    });
  }


  preload(){
    // Som de digitação
    this.load.audio('typeText', './assets/audio/snd_txtal.wav');
  }

  // ── UI ────────────────────────────────────────
  _buildUI() {
    // Bordas e background da caixa
    const border = this.add.graphics();
    border.fillStyle(0xffffff);
    border.fillRect(BX, BY, BW, BH);
    border.fillStyle(0x000000);
    border.fillRect(BX + 4, BY + 4, BW - 8, BH - 8);

    // Nome do speaker
    this.speakerText = this.add.text(BX + 16, BY - 26, '', {
      fontSize: '16px', fontFamily: DIALOG_FONT, color: '#ffffff'
    });

    // Texto do diálogo
    this.dialogText = this.add.text(BX + 20, BY + 18, '', {
      fontSize: '17px', fontFamily: DIALOG_FONT,
      color: '#ffffff',
      wordWrap: { width: BW - 40 },
      lineSpacing: 10
    });

    // Triângulo piscante indicando continuação
    this.tri = this.add.graphics().setAlpha(0);
    this.tri.fillStyle(0xffffff);
    this.tri.fillTriangle(0, 0, 12, 0, 6, 10);
    this.tri.setPosition(BX + BW - 28, BY + BH - 22);
    this.tweens.add({
      targets: this.tri, alpha: { from: 1, to: 0 },
      duration: 380, yoyo: true, repeat: -1
    });

    this.BOX = { BX, BY, BW, BH };

    // Elementos para entrada de nome
    this.inputFrame = this.add.graphics().setVisible(false);
    this.inputLabel = this.add.text(0, 0, 'Qual é o seu nome?', {
      fontSize: '17px', fontFamily: DIALOG_FONT, color: '#ffffff'
    }).setOrigin(0.5, 0).setVisible(false);
    this.inputCursor = this.add.text(0, 0, '', {
      fontSize: '20px', fontFamily: DIALOG_FONT, color: '#ffffff'
    }).setOrigin(0.5, 0.5).setVisible(false);
    this.inputSubtitle = this.add.text(0, 0, '[ ENTER para confirmar ]', {
      fontSize: '11px', fontFamily: DIALOG_FONT, color: '#666666'
    }).setOrigin(0.5, 0).setVisible(false);
  }


  // ── DIÁLOGO ───────────────────────────────────
  _showDialog(index) {
    if (index >= this.DIALOG.length) { this._endDialog(); return; }

    // Processa speaker e texto com placeholder {NAME}
    const entry   = this.DIALOG[index];
    const speaker = entry.speaker.replace('{NAME}', this.playerName);
    const text    = entry.text.replace('{NAME}', this.playerName);
    const color   = entry.type === 'player' ? '#ffff00' : '#ffffff';

    this.speakerText.setText(speaker).setColor(color);

    if (entry.type === 'input') this._showInputMode();
    else this._typeText(text);
  }

  _typeText(text) {
    this.isTyping = true;
    this.tri.setAlpha(0);
    this.dialogText.setText('');
    this._hideInputUI();

    // Som de digitação
    if (!this.typeSound) {
      this.typeSound = this.sound.add('typeText', { volume: 0.3 });
    }

    let i = 0;
    this.currentFullText = text;
    if (this.typeTimer) this.typeTimer.remove();

    // Digitação letra por letra
    this.typeTimer = this.time.addEvent({
      delay: 48,
      callback: () => {
        i++;
        if (!this.typeSound.isPlaying && !this.registry.get('soundOff')) {
          this.typeSound.play();
        }
        this.dialogText.setText(text.substring(0, i));
        if (i >= text.length) {
          this.isTyping = false;
          this.tri.setAlpha(1);
          this.typeTimer = null;
        }
      },
      repeat: text.length - 1
    });
  }

  _skipType() {
    if (this.typeTimer) { this.typeTimer.remove(); this.typeTimer = null; }
    this.dialogText.setText(this.currentFullText);
    this.isTyping = false;
    this.tri.setAlpha(1);
  }

  _nextDialog() {
    this.dialogIndex++;
    this._showDialog(this.dialogIndex);
  }


  // ── INPUT DE NOME ─────────────────────────────
  _showInputMode() {
    this.inputMode = true;
    this.dialogText.setText('');
    this.tri.setAlpha(0);

    this.input.keyboard.disableGlobalCapture();

    const cx = BX + BW / 2;

    // Label da pergunta
    this.inputLabel.setPosition(cx, BY + 20).setVisible(true);

    // Caixa de entrada
    this.inputFrame.clear().setVisible(true);
    this.inputFrame.fillStyle(0xffffff);
    this.inputFrame.fillRect(cx - 130, BY + 52, 260, 48);
    this.inputFrame.fillStyle(0x000000);
    this.inputFrame.fillRect(cx - 127, BY + 55, 254, 42);

    this.inputCursor.setPosition(cx, BY + 76).setVisible(true);
    this.inputSubtitle.setPosition(cx, BY + 108).setVisible(true);

    // Focus no input invisível
    this.domInput.value = '';
    this.domInput.style.pointerEvents = 'auto';
    setTimeout(() => this.domInput.focus(), 50);

    // Listeners para input
    this._onInputChange = () => {
      this.inputCursor.setText(this.domInput.value.toUpperCase());
    };
    this._onDomEnter = (e) => { if (e.key === 'Enter') this._confirmName(); };
    this.domInput.addEventListener('input', this._onInputChange);
    this.domInput.addEventListener('keydown', this._onDomEnter);
  }

  _confirmName() {
    if (!this.inputMode) return;
    const name = this.domInput.value.trim();
    if (!name) return;

    // Salva nome e continua
    this.registry.set('playerName', name.toUpperCase());
    this.playerName = name.toUpperCase();
    this.inputMode  = false;
    this.input.keyboard.enableGlobalCapture();
    this.domInput.removeEventListener('input', this._onInputChange);
    this.domInput.removeEventListener('keydown', this._onDomEnter);
    this.domInput.style.pointerEvents = 'none';
    this._hideInputUI();

    this.dialogIndex++;
    this._showDialog(this.dialogIndex);
  }

  _hideInputUI() {
    this.inputFrame.setVisible(false);
    this.inputLabel.setVisible(false);
    this.inputCursor.setVisible(false);
    this.inputSubtitle.setVisible(false);
  }


  // ── FIM ───────────────────────────────────────
  _endDialog() {
    // Limpa input DOM
    if (this.domInput && this.domInput.parentNode) {
      this.domInput.parentNode.removeChild(this.domInput);
    }
    this.scene.stop();
  }

  update() {
    // Atalho para fechar (ESC)
    if(Phaser.Input.Keyboard.JustDown(this.input.keyboard.addKey('ESC'))) {
      this.scene.stop();
      this.scene.resume('World');
    }
    
    // Cursor piscante no input
    if (this.inputMode && this.inputCursor.visible) {
      const val   = this.domInput.value.toUpperCase();
      const blink = Math.floor(this.time.now / 500) % 2 === 0 ? '▮' : ' ';
      this.inputCursor.setText(val + blink);
    }
  }
}


export default DialogScene;