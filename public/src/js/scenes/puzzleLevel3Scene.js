class PuzzleLevel3Scene extends Phaser.Scene {
    constructor() {
        super({ key: 'PuzzleLevel3Scene' });
    }

    init(data) {
        // Configuração inicial
        this.onEnd  = data.onEnd || null;
        this.CX     = 450;
        this.CY     = 160;
        this.level  = 0;
        this.situationText = null;
        this.npc    = data.npc || null;
        this.data  = data.data;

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
        this.BOX_NAME = {
            fontSize: '15px',
            fontFamily: '"Rajdhani", sans-serif',
            fontStyle: 'bold',
            fill: '#ffffff',
            stroke: '#1a0033',
            strokeThickness: 5,
            shadow: { offsetX: 0, offsetY: 0, color: '#6e6bc66a', blur: 10, fill: true }
        }
        this.HUD_SM = { ...this.HUD, fontSize: '15px' };
        this.HUD_LG = { ...this.HUD, fontSize: '26px' };
        this.CONTEXT = {...this.BOX_NAME, align: 'center'};
        this.QUESTION = {
            ...this.BOX_NAME,
            align: 'center',
            wordWrap: {width: 170}
        }
        
        // Física do objeto que cai
        this.acceleration = 2;
        this.time = 0;
        this.greenCrate = null;
        this.startTime = 0;
        this.start = false;
        this.velocity = 0;
        this.objects = [];
        
        // Colunas de drop
        this.columns = [
            {x: 64, y: 478 },
            {x: 448, y: 478 },
            {x: 832, y: 478 }
        ]
        this.shuffleData = []
        this.index = 0;
        this.columnsBox = []
        this.gravity = 100
        this.score = 0;
        this.speed = 120
        this.scoreText = null
        this.question = null
        this.nameQuestion = null
        this.timer = null
        this.initCount = 0;
        this.readTime = 10;

        this.escKey = this.input.keyboard.addKey('ESC');
        this.overlay = null;
        this.btn = null;
        this.label = null;
        this.controls = null;
        this.puzzleTittle = null;
        this.context = null;
        this.feedbackSignal = null;
        this.positiveFeedback = null;
        this.negativeFeedback = null;
        this.halfRightFeedback = null;
    }

    preload() {
        // Mapas e tilesets
        this.load.tilemapTiledJSON('Puzzle3', './assets/mapas/puzzle3/puzzle3Map.json');
        this.load.image('factoryTiles',  './assets/mapas/puzzle3/factoryTiles.png');
        this.load.image('monitorTiles',  './assets/mapas/puzzle3/monitorTiles.png');

        // Áudio
        this.load.audio('puzzleMusic', './assets/audio/puzzle.mp3');
        this.load.audio('positiveFeedback', './assets/audio/large_positive_feedback.mp3');
        this.load.audio('negativeFeedback', './assets/audio/negative_feedback.mp3');
        this.load.audio('halfRightFeedback', './assets/audio/half_right_feedback.mp3');
        
        // Imagens
        this.load.image('greenCrate', './assets/mapas/puzzle3/greenCrate.png');
        this.load.image('yellowCrate', './assets/mapas/puzzle3/yellowCrate.png');
        this.load.image('redCrate', './assets/mapas/puzzle3/redCrate.png');
        this.load.image('controls', './assets/sprites/puzzle3_controls.png');
    }

    create() {
        // Carregamento do mapa e tilesets
        const map = this.make.tilemap({ key: 'Puzzle3' });
        const tilesets = [
            map.addTilesetImage('factoryTiles',  'factoryTiles'),
            map.addTilesetImage('monitorTiles',  'monitorTiles'),
        ];

        // Camadas do mapa
        const bgLayer   = map.createLayer('bgLayer',   tilesets, 0, 0).setDepth(0);
        const pathLayer = map.createLayer('pathLayer', tilesets, 0, 0).setDepth(1);
        const dropLayer = map.createLayer('dropLayer', tilesets, 0, 0).setDepth(3)

        // Coloca monitores (objetos) nas posições do mapa
        const monitorsLayer = map.getObjectLayer('monitorObjLayer');
        if (monitorsLayer) {
            monitorsLayer.objects.forEach(obj => {
                this.physics.add.existing(obj, true)
                this.columnsBox.push(obj)
                this.add.text(obj.x+64, obj.y+16, this.data.classes[obj.id-1], this.HUD_SM)
                    .setOrigin(0.5, 0.5)
                    .setDepth(3);
            });
        }

        // Áudio de feedbacks
        this.positiveFeedback = this.sound.add('positiveFeedback', { volume: 0.6 });
        this.negativeFeedback = this.sound.add('negativeFeedback', { volume: 0.9 });
        this.halfRightFeedback = this.sound.add('halfRightFeedback', { volume: 0.6 });

        // Interface de tela inicial
        this.puzzleTittle = this.add.text(this.CX, this.CY, 'Puzzle 3: Filtragem de Dados', this.HUD_LG)
            .setOrigin(0.5)
            .setDepth(10);
        this.context = this.add.text(this.CX, this.CY+30, this.data.context, this.CONTEXT).setOrigin(0.5, 0).setDepth(10)
        this.timer = this.add.text(450, 255, "", this.HUD_LG).setOrigin(0.5,0.5).setDepth(10)
        this.overlay = this.add.rectangle(0, 0, 900, 510, 0x000000, 0.88).setOrigin(0).setDepth(3);
        this.musicPuzzle = this.sound.add('puzzleMusic', { loop: true, volume: 0.7 });

        // Botão de início com hover effects
        this.btn = this.add.rectangle(450, 300, 200, 50, 0x4a00e0)
            .setInteractive()
            .setDepth(4);
        this.label = this.add.text(450, 300, 'Start', this.HUD)
            .setOrigin(0.5)
            .setDepth(5);

        this.btn.on('pointerover',  () => this.btn.setFillStyle(0x7b2ff7));
        this.btn.on('pointerout',   () => this.btn.setFillStyle(0x4a00e0));
        this.btn.on('pointerdown',  () => this.btn.setFillStyle(0x2a0080));
        this.btn.on('pointerup',    () => {
            this.btn.setFillStyle(0x4a00e0);
            const bgMusic = this.registry.get('bgMusic');
            if (bgMusic && bgMusic.isPlaying) {
              bgMusic.pause();
            }
            if (!this.registry.get('musicOff')) {
                this.musicPuzzle.play();
            }
            this.scene.pause();
            this.scene.launch('Puzzle3TutorialScene', { onEnd: () => {
                this.scene.stop('Puzzle3TutorialScene');
                this.scene.resume();
                this.initPuzzle();
            } });
        });

        // Controles de teclado
        this.keyObjects = this.input.keyboard.addKeys({ 
            left: 'Q',
            right: "E",
            special: "SPACE"
        });
    }

    update() {
        // ESC sai do puzzle
        if(Phaser.Input.Keyboard.JustDown(this.input.keyboard.addKey('ESC'))) {
            if (!this.registry.get('musicOff')) {
                this.musicPuzzle.stop();
            }
            this.scene.stop();
            this.scene.wake('World');
        }
        
        // Executa movimento durante o jogo
        if(this.start) {
            this.moveCurrentObj()
        }
    }

    initPuzzle() {
        // Limpa interface de carregamento
        this.overlay.destroy();
        this.btn.destroy();
        this.label.destroy();
        this.puzzleTittle.destroy();
        this.context.destroy();

        // Cria zonas de queda para cada coluna com labels
        this.columns.forEach((column, index) => {
            const zone = this.add.zone(column.x, column.y, 128, 32);
            let style = {...this.HUD_SM, wordWrap: { width: 128 }, align: "center"}
            this.question = this.add.text(256, 208, "", this.QUESTION).setOrigin(0.5,0.5).setDepth(6);
            this.nameQuestion = this.add.text(644, 208, "", this.QUESTION).setOrigin(0.5,0.5).setDepth(6);
            this.add.text(column.x, column.y, this.data.classes[index], style)
                .setOrigin(0.5, 0.5)
                .setDepth(5);
            this.physics.add.existing(zone, true)
            column.zone = zone
        })

        // UI de pontos e feedback visual
        this.scoreText = this.add.text(20, 20, "Pontos: 0", this.HUD).setDepth(3)
        this.feedbackSignal = this.add.rectangle(640, 208, 180, 208, 0x000000).setOrigin(0.5,0.5).setDepth(99).setVisible(true);

        // Inicia jogo
        this.start = true;
        this.processData();
    }

    moveCurrentObj() {
        if(typeof this.shuffleData[this.index] == 'undefined') return
        const timePassed = Math.floor((this.game.getTime()-this.shuffleData[this.index].creationTime)/1000)
        
        // Feedback visual desaparece após 2 segundos
        if(timePassed == 2) {
            this.feedbackSignal.setFillStyle(0x000000);
        }
        
        // Mostra o tempo restante para ler a pergunta
        if(timePassed < this.readTime) {
            this.timer.setText(this.readTime-timePassed)
            return;
        } else if (timePassed == this.readTime) {
            this.timer.setText("")
            this.nameQuestion.setText("");
        }

        // Movimento vertical e horizontal
        const currentColumn = this.shuffleData[this.index].currentColumn
        this.shuffleData[this.index].obj.setVelocityY(150);
        
        if (Phaser.Input.Keyboard.JustDown(this.keyObjects.left)) {
            if (currentColumn == 0) {
                this.shuffleData[this.index].obj.setPosition(this.columns[this.columns.length - 1].x, this.shuffleData[this.index].obj.y)
                this.shuffleData[this.index].currentColumn = this.columns.length - 1
            } else {
                this.shuffleData[this.index].obj.setPosition(this.columns[currentColumn - 1].x, this.shuffleData[this.index].obj.y)
                this.shuffleData[this.index].currentColumn -= 1 
            }
        }
        
        if (Phaser.Input.Keyboard.JustDown(this.keyObjects.right)){
            if (currentColumn == this.columns.length - 1) {
                this.shuffleData[this.index].obj.setPosition(this.columns[0].x, this.shuffleData[this.index].obj.y)
                this.shuffleData[this.index].currentColumn = 0
            } else {
                this.shuffleData[this.index].obj.setPosition(this.columns[currentColumn + 1].x, this.shuffleData[this.index].obj.y)
                this.shuffleData[this.index].currentColumn += 1 
            }
        }
        
        // Velocidade aumentada com boost
        if (this.keyObjects.special.isDown) this.shuffleData[this.index].obj.setVelocityY(this.speed * 4);
    }

    processData(data) {
        // Embaralha dados para ordem aleatória
        this.shuffleData = this.shuffleArray(this.data.objs)

        // Cria objeto para o item atual
        const currentData = this.shuffleData[this.index];
        this.shuffleData[this.index].obj = this.createObject(
            currentData.texture,
            this.getRandomInt(0, 2),
            currentData.right_column,
            currentData.mid_column,
            currentData.wrong_column
        )

        // Atualiza exibição de pontos
        this.scoreText.setText("Pontos: " + this.score)
    }

    getRandomInt(min, max) {
        // Retorna número inteiro aleatório entre min e max
        return Math.floor(Math.random() * (max - min + 1)) + min;
    }

    shuffleArray(array) {
        // Fisher-Yates shuffle
        const newArray = [...array];
        for (let i = newArray.length - 1; i > 0; i--) {
            const j = Math.floor(Math.random() * (i + 1));
            [newArray[i], newArray[j]] = [newArray[j], newArray[i]];
        }
        return newArray;
    }

    createObject(texture = "greenCrate", initial_column, right_column, mid_column, wrong_column) {
        // Cria física e posiciona no topo
        const obj = this.physics.add.image(this.columns[initial_column].x, 40, texture).setScale(0.5).setDepth(2);
        this.shuffleData[this.index].creationTime = this.game.getTime()

        this.shuffleData[this.index].currentColumn = initial_column;
        this.question.setText(this.shuffleData[this.index].question);
        this.objects.push(obj);

        // Detecta colisão com zonas (colunas)
        this.columns.map((column, index) => {
            obj.check = false
            this.physics.add.overlap(obj, column.zone, () => {
                // Remove objeto após atingir a zona de queda
                if(obj.y >= this.columns[right_column].y) {
                    obj.destroy()
                    this.index += 1
                    this.scoreText.setText("Pontos: " + this.score)
                    
                    if(this.index == this.shuffleData.length) {
                        this.finishGame();
                        return
                    }
                    
                    // Próximo objeto
                    const currentData = this.shuffleData[this.index];
                    this.shuffleData[this.index].obj = this.createObject(
                        currentData.texture,
                        this.getRandomInt(0, 2),
                        currentData.right_column,
                        currentData.mid_column,
                        currentData.wrong_column
                    )
                    return
                }

                // Não permite múltiplas colisões
                if (obj.check) return;

                // Verifica se colisão está na coluna correta e aplica pontuação
                if(index == right_column) {
                    this.score += 2
                    if (!this.registry.get('soundOff')) this.positiveFeedback.play();
                    this.feedbackSignal.setFillStyle(0x00ff00);
                    this.nameQuestion.setText("CORRETO!")
                } else if (index == mid_column) {
                    if (!this.registry.get('soundOff')) this.halfRightFeedback.play();
                    this.feedbackSignal.setFillStyle(0xffff00);
                    this.nameQuestion.setText("MEIO-CERTO!")
                    this.score += 1
                } else if (index == wrong_column) {
                    if (!this.registry.get('soundOff')) this.negativeFeedback.play();
                    this.feedbackSignal.setFillStyle(0xff4444);
                    this.nameQuestion.setText("ERRADO!")
                }
                obj.check = true
            })
        })
        
        // Guarda propriedades para referência
        obj.right_column = right_column;
        obj.mid_column = mid_column;
        obj.wrong_column = wrong_column;
        obj.time = this.game.loop.delta/1000;
        obj.velocity = 0;
        
        return obj;
    }
    
    finishGame() {
        // Define feedback e cor baseado na pontuação
        let corTxt = null;
        let feedback = null;
        if(this.score > 15) {
            corTxt = "#00ff88"
            feedback = "Você foi muito bem!"
        } else if (this.score <= 15 && this.score >= 10) {
            corTxt = "#ffff00"
            feedback = "Você passou, mas poderia ter ido melhor"
        } else if (this.score < 10) {
            corTxt = "#ff4444"
            feedback = "Por favor, tente novamente"
        }

        // Janela de feedback
        const janela = this.add.container(450, 250).setDepth(1000).setScrollFactor(0);

        const bg = this.add.rectangle(0, 0, 420, 200, 0x000000, 0.92);
        janela.add(bg);

        const topGfx = this.add.graphics();
        topGfx.fillStyle(parseInt(corTxt.replace('#', '0x')), 0.8);
        topGfx.fillRect(-210, -100, 420, 2);
        janela.add(topGfx);

        janela.add(this.add.text(0, -78, "Pontos: " + this.score, {
        ...this.HUD_SM, fill: corTxt
        }).setOrigin(0.5));

        janela.add(this.add.text(0, -18, feedback, {
        ...this.HUD, fill: '#ffffff', align: 'center',
        wordWrap: { width: 370 }
        }).setOrigin(0.5));

        // Botão continuar / reiniciar
        const labelBotao = "Continuar";
        const btnTxt = this.add.text(0, 68, labelBotao, {
        ...this.HUD_SM, fill: '#666666'
        }).setOrigin(0.5).setInteractive({ useHandCursor: true });

        btnTxt.on("pointerover", () => btnTxt.setColor(corTxt));
        btnTxt.on("pointerout",  () => btnTxt.setColor('#666666'));
        btnTxt.on("pointerup", () => {
            // Reinicia se score é baixo
            if(this.score < 10) {
                if (!this.registry.get('musicOff')) {
                    this.musicPuzzle.stop();
                }
                this.scene.restart()
                return
            }
            
            // Atualiza estado de vitória do NPC
            const score_registry = this.registry.get('score')
            if (typeof this.npc.won[0] == "undefined") {
                this.registry.set('score', score_registry + this.score)
                this.npc.won[0] = this.score;
            } else if (this.score >= this.npc.won[0]) {
                this.registry.set('score', score_registry + (this.score - this.npc.won))
                this.npc.won[0] = this.score;
            }
            janela.destroy();
            if (!this.registry.get('musicOff')) {
                this.musicPuzzle.stop();
            }
            this.scene.stop()
            this.scene.resume('World')
        });

        janela.add(btnTxt);

        // Animação de entrada
        janela.setScale(0);
        this.tweens.add({ targets: janela, scale: 1, duration: 250, ease: "Back.easeOut" });
    }

    createNextObject() {
        // Cria próximo objeto se houver
        if (this.index < this.shuffleData.length) {
            const currentData = this.shuffleData[this.index];
            this.shuffleData[this.index].obj = this.createObject(
                currentData.texture,
                this.getRandomInt(0, 2),
                currentData.right_column,
                currentData.mid_column,
                currentData.wrong_column
            );
        }
    }

    isInColumn(column, obj) {
        // Verifica se objeto está dentro de uma coluna
        const result = obj.x < this.columns[column].x + 128 && obj.x > this.columns[column].x && obj.y  > this.columns[column].y
        return result
    }

    removeObject(obj) {
        // Remove objeto da física e lista de objetos
        obj.destroy();
        this.objects = this.objects.filter(o => o !== obj);
    }

    // renderPosition(box) {
    //     box.obj.time += this.game.loop.delta/1000;
    //     // console.log(box.time + "|" +box.velocity)
    //     const s = 40 + (box.obj.velocity * box.obj.time) + (0.5 * this.acceleration * (box.obj.time * box.obj.time));
    //     box.obj.velocity = box.obj.velocity + this.acceleration * box.obj.time
    //     // console.log(s)
    //     box.obj.y = s;
    // }
}

export default PuzzleLevel3Scene;
