class Context extends Phaser.Scene {
    constructor() {
        super({
            key: 'Context'
        })

        // Controle de digitacao
        this.textMemory = "";
        this.currentIndexSpeech = 0;
        this.isTyping = false;
    }

    preload() {
        // Audios de teclado para a digitacao
        this.load.audio('typing1', './assets/audio/typing1.mp3');
        this.load.audio('typing2', './assets/audio/typing2.mp3');
        this.load.audio('typing3', './assets/audio/typing3.mp3');
        this.load.audio('typing4', './assets/audio/typing4.mp3');
    }
 
    create() {
        // Carrega arquivos de som
        this.typing1 = this.sound.add('typing1', { volume: 0.6 });
        this.typing2 = this.sound.add('typing2', { volume: 0.6 });
        this.typing3 = this.sound.add('typing3', { volume: 0.6 });
        this.typing4 = this.sound.add('typing4', { volume: 0.6 });

        this.audio = [this.typing1, this.typing2, this.typing3, this.typing4];

        // Posicao e dimensoes da caixa de dialogo
        this.x = this.cameras.main.width / 2;
        this.y = this.cameras.main.height / 2;
        this.height = 500;
        this.width = 600;
        this.title = "[ BEM-VINDO AO CLIMB.EXE ]"
           
        this.designBox();
        this.mainText = this.add.text(this.x - 280, this.y - 180, '', { 
            fontSize: '18px', 
            color: '#ffffff', 
            fontFamily: '"Courier New", monospace',
            wordWrap: { width: 560 }, 
            lineSpacing: 10
        });

        this.mainTitle = this.add.text(this.x - 150, this.y - 220, this.title, {
            fontSize: '18px', 
            color: '#ffffff', 
            fontFamily: '"Courier New", monospace',
            wordWrap: { width: 560 }, 
            lineSpacing: 10
        });

        // Dica de interacao
        this.mainNotice = this.add.text(this.x - 90, this.y + 200, '[Pressione Enter]', {
            fontSize: '18px', 
            color: '#ffffff', 
            fontFamily: '"Courier New", monospace',
            wordWrap: { width: 560 }, 
            lineSpacing: 10
        });
        this.mainNotice.setVisible(false);
        
        // Historico da cena
        this.speech = [
            "Você acaba de conseguir uma vaga de estágio na Nexus Corp, uma das maiores e mais ambiciosas empresas de Inteligência Artificial do mundo!",
            "Seu grande objetivo aqui é subir de cargo e construir uma carreira de sucesso!",
            "Para conquistar suas promoções, você precisará provar seu valor técnico. Explore o escritório, converse com seus colegas e revise o que aprendeu sobre IA nos cursos da IBM SkillsBuild.",
            "Cada acerto rende Pontos de Prestígio e aproxima você do próximo nível na empresa.",
            "Mas fique de olhos e ouvidos abertos!",
            "Nem tudo na Nexus Corp funciona como deveria, e os corredores estão cheios de segredos corporativos. O seu conhecimento técnico será a sua maior arma para descobrir a verdade e mudar o futuro da empresa.",
            "Ao chegar no escritório, vá até a secretaria e faça seu primeiro teste!",
            "O seu primeiro dia começa agora! Boa sorte!"
        ];

        this.typeParagraph();
        
        // Controle de digitacao rapida e navegacao de paragrafo
        this.input.keyboard.on('keydown-ENTER', () => {
            if (this.isTyping == true) {
                // Pula a digitacao
                this.typeTimer.destroy();
                this.mainText.setText(this.textMemory + this.currentParagraph);
                this.isTyping = false;
                this.mainNotice.setVisible(true);
            } else {
                // Avanca para proximo paragrafo
                this.textMemory += this.currentParagraph + "\n\n";
                this.currentIndexSpeech++;

                if (this.currentIndexSpeech == this.speech.length) {
                    this.scene.stop();
                    this.scene.resume('World');
                    this.registry.set('character', this.registry.get('character'));
                    this.registry.set('started', this.registry.get('started'));
                    
                    return;
                }
                // Limpa a tela no 4o paragrafo
                if (this.currentIndexSpeech == 4) {
                    this.textMemory = "";
                    this.mainText.setText("");
                }
                this.typeParagraph();
            }
        });

        // Cursor piscante
        this.showCursor = false;
        this.time.addEvent({
            delay: 400,
            loop: true,
            callback: () => {
                if (this.isTyping == false) {
                    this.showCursor = !this.showCursor;
                    
                    if (this.showCursor) {
                        this.mainText.setText(this.textMemory + this.currentParagraph + " ▮");
                    } else {
                        this.mainText.setText(this.textMemory + this.currentParagraph);
                    }
                }
            }
        });

    }

    designBox() {
        // Desenha caixa de dialogo com borda
        this.box = this.add.graphics();
        this.box.fillStyle(0x000000, 1);
        this.box.fillRoundedRect(this.x - this.width /2, this.y - this.height / 2, this.width, this.height);

        this.box.lineStyle(4, 0xffffff, 1);
        this.box.strokeRoundedRect(this.x - this.width / 2, this.y - this.height / 2, this.width, this.height);
    }

    typeParagraph() {
        this.isTyping = true;
        this.mainNotice.setVisible(false);
        
        this.currentParagraph = this.speech[this.currentIndexSpeech];

        let i = 0;

        // Digitacao letra por letra com som aleatorio
        this.typeTimer = this.time.addEvent({
            delay: 35,
            repeat: this.currentParagraph.length - 1,
            callback: () => {
                i++;
                this.mainText.setText(this.textMemory + this.currentParagraph.substring(0, i));
                
                // Toca som aleatorio se som estiver ligado
                if (!this.registry.get('soundOff')) {
                    const randomIndex = Phaser.Math.Between(0, this.audio.length - 1);
                    this.audio[randomIndex].play();
                }

                if (i == this.currentParagraph.length) {
                    this.isTyping = false;
                    this.mainNotice.setVisible(true);
                }
            }
        });
    }
}

export default Context;
