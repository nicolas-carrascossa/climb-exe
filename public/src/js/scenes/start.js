class Start extends Phaser.Scene {
    constructor() {
        super({
            key: 'Start'
        });
        this.started = false;
    }

    preload() {
        // Imagens e botões
        this.load.image('start', './assets/img/start_button.png');
        this.load.image('resume', './assets/img/resume_button.png');
        this.load.image('background', './assets/img/start_screen.jpeg');
        this.load.image('title', './assets/img/start_title.png');
        this.load.image('options', './assets/img/options_button.png');
        this.load.image('wasd', './assets/img/wasd.png');
        this.load.image('credits', './assets/img/credits_button.png');
        this.load.image('arrows', './assets/img/arrow_keys.png');
        
        // Áudio
        this.load.audio('bgMusic', './assets/audio/bgMusic.mp3');
        this.load.audio('startMusic', './assets/audio/startMusic.mp3');
    }

    create() {
        // Inicializa estado de som e música
        this.registry.set('musicOff', false);
        this.registry.set('soundOff', false);

        // Lança World e pausa até transição
        this.scene.launch('World');
        this.scene.get('World').events.once('create', () => {
            this.scene.pause('World');
            this.scene.bringToTop('Start');
        });

        // Setup de música
        this.registry.set('musicStart', this.sound.add('startMusic', { loop: true, volume: 1 }));
        this.registry.get('musicStart').play();
        this.registry.set('bgMusic', this.sound.add('bgMusic', { loop: true, volume: 1 }));
        this.registry.get('bgMusic').play();
        this.registry.get('bgMusic').pause();

        // Interface gráfica
        const title = this.add.image(450, 100, 'title').setScale(1);
        const wasd = this.add.image(100, 460, 'wasd').setScale(0.08);
        const arrows = this.add.image(165, 460, 'arrows').setScale(0.08);

        // Botão de opções
        const optionsButton = this.add.image(450, 330, 'options').setInteractive();
        optionsButton.setScale(0.45);
        optionsButton.on('pointerdown', () => {
            this.scene.sleep();
            this.scene.run('Options');
            this.scene.bringToTop('Options');
        });

        // Botão de créditos
        const creditsButton = this.add.image(450, 408, 'credits').setInteractive();
        creditsButton.setScale(0.24);
        creditsButton.on('pointerdown', () => {
            this.scene.sleep();
            this.scene.run('Credits');
            this.scene.bringToTop('Credits');
        });

        // Botão inicial com transição pixelada
        const startButton = this.add.image(450, 250, 'start').setInteractive();
        startButton.setScale(0.5);
        startButton.on('pointerdown', () => {
            this.registry.get('musicStart').pause();

            const cam = this.cameras.main;
            const pixel = cam.postFX.addPixelate(16);
            pixel.strength = 0;

            this.tweens.add({
                targets: pixel,
                amount: { from: -1, to: 16 },
                duration: 500,
                ease: 'Power2',
                onComplete: () => {
                    this.scene.sleep();
                    if (!this.started) {
                        this.scene.run('CharacterScene');
                        this.scene.bringToTop('CharacterScene');
                        this.started = true;
                    } else {
                        this.scene.resume('World');
                    }
                }
            });
        });

        // Retorno da cena com transição de entrada
        this.events.on('wake', () => {
            if (!this.registry.get('musicOff')) {
                this.registry.get('musicStart').play();
            }
            this.cameras.main.postFX.clear();
            const pixel = this.cameras.main.postFX.addPixelate(16);
            pixel.strength = 16;

            this.tweens.add({
                targets: pixel,
                amount: { from: 16, to: -1 },
                duration: 1000,
                ease: 'Power2'
            });

            // Alterna botão de start para resume
            if (this.registry.get('started')) {
                startButton.setTexture('resume').setScale(0.232);
            } else {
                startButton.setTexture('start');
            }
        });

        // UI de controles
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

        this.add.text(20, 375, 'Interagir : Tecla "E"', style);
        this.add.text(20, 425, 'Andar : ', style);
        this.add.text(20, 400, 'Pular Dialogo : Tecla "Enter"', style);
    }
}

export default Start;