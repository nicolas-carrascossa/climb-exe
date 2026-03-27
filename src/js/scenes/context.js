class Context extends Phaser.Scene {
    constructor() {
        super({
            key: 'Context'
        })

        this.textMemory = "";
        this.currentIndexSpeech = 0;
        this.isTyping = false;
    }

    create() {
        this.x = this.cameras.main.width / 2;
        this.y = this.cameras.main.height / 2;
        this.altura = 500;
        this.largura = 600;
        this.title = "[ BEM-VINDO AO CLIMB.EXE ]"
           
        // Texto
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

        // Aviso para pressionar enter para pular os parágrafos
        this.mainNotice = this.add.text(this.x - 90, this.y + 200, '[Pressione Enter]', {
            fontSize: '18px', 
            color: '#ffffff', 
            fontFamily: '"Courier New", monospace',
            wordWrap: { width: 560 }, 
            lineSpacing: 10
        });
        this.mainNotice.setVisible(false);
        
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
        this.input.keyboard.on('keydown-ENTER', () => {
            // se this.isTyping == true 
            //     paragrafo inteiro
            // se nao 
            //     proximo paragrafo

            if (this.isTyping == true) {
                //let currentParagraph = this.speech[this.currentIndexSpeech];
                this.typeTimer.destroy();
                this.mainText.setText(this.textMemory + this.currentParagraph);
                this.isTyping = false;

                this.mainNotice.setVisible(true);
            } else {
                this.textMemory += this.currentParagraph + "\n\n";
                this.currentIndexSpeech++;

                if (this.currentIndexSpeech == this.speech.length) {
                    this.scene.stop();
                    this.scene.resume('World');
                    // Reload dos registros para ativar o evento de change-data na cena World
                    this.registry.set('character', this.registry.get('character'));
                    this.registry.set('started', this.registry.get('started'));
                    
                    return;
                }
                if (this.currentIndexSpeech == 4) {
                    this.textMemory = "";
                    this.mainText.setText("");
                }
                this.typeParagraph();
            }
        });

        // Cursor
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
        })
    }

    designBox() {
        // Cria o background
        //this.cameras.main.setBackgroundColor('#000000');

        // Cria a caixa de texto
        this.box = this.add.graphics();
        this.box.fillStyle(0x000000, 1);
        this.box.fillRoundedRect(this.x - this.largura /2, this.y - this.altura / 2, this.largura, this.altura);

        // Cria a borda da caixa
        this.box.lineStyle(4, 0xffffff, 1);
        this.box.strokeRoundedRect(this.x - this.largura / 2, this.y - this.altura / 2, this.largura, this.altura);
    }

    typeParagraph() {
        this.isTyping = true;
        this.mainNotice.setVisible(false);
        
        this.currentParagraph = this.speech[this.currentIndexSpeech];

        let i = 0;

        this.typeTimer = this.time.addEvent({
            delay: 35,
            repeat: this.currentParagraph.length - 1,
            callback: () => {
                i++;
                this.mainText.setText(this.textMemory + this.currentParagraph.substring(0, i));
                if (i == this.currentParagraph.length) {
                    this.isTyping = false;
                    this.mainNotice.setVisible(true);
                }
            }
        });
    }
}

export default Context;

