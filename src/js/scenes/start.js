class Start extends Phaser.Scene {
    constructor() {
        super({
            key: 'Start'
        });
        this.started = false;
    }

    preload() {
        this.load.image('start', 'assets/img/start_button.png');
        this.load.image('resume', 'assets/img/resumeButton.png');
        this.load.image('background', 'assets/img/start_screen.jpeg');
        this.load.image('title', 'assets/img/start_title.png');
        this.load.image('options', 'assets/img/options_button.png');
        this.load.image('wasd', 'assets/img/wasd.png');
        this.load.audio('bgMusic', 'assets/audio/bgMusic.mp3');
    }

    create() {

        this.scene.start('PuzzleLevel3Scene', { npc: null, dados: {
            "classes": [
                "Caixa 1",
                "Caixa 2",
                "Caixa 3"
            ],
            "objs": [
                {
                    
                    "name": "caixa 1",
                    "right_column": 0,
                    "mid_column": 1,
                    "wrong_column": 2,
                    "texture": "greenCrate",
                    "pergunta": "que cor e o ceu?"
                },
                {
                    "name": "caixa 2",
                    "right_column": 2,
                    "mid_column": 1,
                    "wrong_column": 0,
                    "texture": "redCrate"
                },
                {
                    
                    "name": "caixa 1",
                    "right_column": 0,
                    "mid_column": 1,
                    "wrong_column": 2,
                    "texture": "greenCrate"
                },
                {
                    "name": "caixa 2",
                    "right_column": 2,
                    "mid_column": 1,
                    "wrong_column": 0,
                    "texture": "redCrate"
                },
                {
                    
                    "name": "caixa 1",
                    "right_column": 0,
                    "mid_column": 1,
                    "wrong_column": 2,
                    "texture": "greenCrate"
                }
            
            ]
        } });
        
        this.scene.launch('World');
        this.scene.get('World').events.once('create', () => {
            this.scene.pause('World');
            this.scene.bringToTop('Start');
        });

        this.music = this.sound.add('bgMusic', { loop: true, volume: 1 });

        const title = this.add.image(450, 100, 'title').setScale(1);

        const wasd = this.add.image(100, 460, 'wasd').setScale(0.08);

        const optionsButton = this.add.image(450, 330, 'options').setInteractive();
        optionsButton.setScale(0.45);
        optionsButton.setBody
        optionsButton.on('pointerdown', () => {
            this.scene.sleep();
            this.scene.run('Options');
            this.scene.bringToTop('Options');
        });

        const startButton = this.add.image(450, 250, 'start').setInteractive();
        startButton.setScale(0.5);
        startButton.on('pointerdown', () => {
            if (!this.music.isPlaying && !this.music.isPaused) this.music.play(); // ← changed

            const cam = this.cameras.main;
            const pixel = cam.postFX.addPixelate(16);
            pixel.strength = 0;

            if (this.started) {
                this.scene.resume('World');
            }

            this.tweens.add({
                targets: pixel,
                amount: { from: -1, to: 16 },
                duration: 500,
                ease: 'Power2',
                onComplete: () => {
                    if (!this.started) {
                        this.scene.run('CharacterScene');
                        startButton.setTexture('resume');
                        startButton.setScale(0.52);
                        this.started = true;
                    }
                    this.scene.sleep();
                    this.scene.bringToTop('CharacterScene');
                }
            });
        });

        this.events.on('wake', () => {
            this.cameras.main.postFX.clear();
            const pixel = this.cameras.main.postFX.addPixelate(16);
            pixel.strength = 16;

            this.tweens.add({
                targets: pixel,
                amount: { from: 16, to: -1 },
                duration: 1000,
                ease: 'Power2'
            });
        });

        const style = {
            fontSize: '15px',
            fontFamily: '"Rajdhani", sans-serif',
            fontStyle: 'bold',
            fill: '#ffffff',
            stroke: '#1a0033',
            strokeThickness: 5,
            backgroundColor: '#34343400',
            padding: { x: 14, y: 8 },
            shadow: { offsetX: 0, offsetY: 0, color: '#6e6bc66a', blur: 10, fill: true }
        };

        this.add.text(20, 375, 'Interagir : "E"', style);
        this.add.text(20, 425, 'Andar : ', style);
        this.add.text(20, 400, 'Pular Dialogo : "Enter"', style);
    
}
}

export default Start;