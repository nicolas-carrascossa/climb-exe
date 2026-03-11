class Start extends Phaser.Scene {
    constructor() {
        super({
            key: 'Start'
        });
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
        optionsButton.on('pointerdown', () => {
            this.scene.sleep();
            this.scene.run('Options');
            this.scene.bringToTop('Options');
        });

        const startButton = this.add.image(450, 250, 'start').setInteractive();
        startButton.setScale(0.5);
        startButton.on('pointerdown', () => {
            if (!this.music.isPlaying && !this.music.isPaused) this.music.play();

            const cam = this.cameras.main;
            const blur = cam.postFX.addBlur(0, 2, 2, 1);
            blur.strength = 0;

            this.tweens.add({
                targets: blur,
                strength: 1,
                duration: 900,
                ease: 'Power2',
                onComplete: () => {
                    // CÓDIGO CORRIGIDO AQUI: Se "started" for vazio ou falso, ele abre os personagens!
                    if (!this.registry.get('started')) {
                        this.registry.set('started', true);
                        this.scene.run('CharacterScene');
                        this.scene.bringToTop('CharacterScene');
                    } else {
                        this.scene.resume('World');
                    }
                    
                    this.scene.sleep();

                    this.events.on('wake', () => {
                        cam.postFX.clear();
                        startButton.setTexture('resume');
                        startButton.setScale(0.52);
                    });
                }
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