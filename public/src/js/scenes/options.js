class Options extends Phaser.Scene {
    constructor() {
        super({
            key: 'Options',
            backgroundColor: '#000000'
        });
        // Controles de áudio
        this.soundOff = false
        this.musicOff = false
    }
    preload() {
        // Carrega assets da tela de opções
        this.load.image('start', './assets/img/start_button.png');
        this.load.image('background', './assets/img/start_screen.jpeg');
        this.load.image('title', './assets/img/start_title.png');
        this.load.image('options', './assets/img/options_button.png');
        this.load.image('soundOn', './assets/img/soundOn.png');
        this.load.image('soundOff', './assets/img/soundOff.png');
        this.load.image('soundLabel', './assets/img/soundLabel.png');
        this.load.image('musicLabel', './assets/img/musicLabel.png');
        this.load.image('backButton', './assets/img/backButton.png');
    }
    create() {
        // Observa mudanças na música
        this.registry.events.on('changedata-musicOff', (parent, key, value) => {
            console.log("musicOff changed: " + value);
            if(this.registry.get('musicOff')) {
                this.registry.get('musicStart').pause();
                return;
            }
            this.registry.get('musicStart').resume();
        })
        
        // Recupera estado anterior dos toggles
        this.soundOff = typeof this.registry.get('soundOff') === 'boolean' ? this.registry.get('soundOff') : false;
        this.musicOff = typeof this.registry.get('musicOff') === 'boolean' ? this.registry.get('musicOff') : false;
        
        // Fundo
        const bg = this.add.image(425, 250, 'background').setScale(0.5);
        bg.postFX.addBlur(0, 2, 2, 1);
        
        // Botões de som e música
        const soundOn = this.add.image(325, 260, 'soundOn').setInteractive();
        const musicOn = this.add.image(525, 260, 'soundOn').setInteractive();
        
        // Labels dos controles
        const soundLabel = this.add.image(325, 200, 'soundLabel');
        const musicLabel = this.add.image(525, 200, 'musicLabel');
        
        const backButton = this.add.image(100, 50, 'backButton').setInteractive();
        
        // Define ícones iniciais baseado no estado
        soundOn.setTexture(this.soundOff ? 'soundOff' : 'soundOn');
        musicOn.setTexture(this.musicOff ? 'soundOff' : 'soundOn');

        // Volta para início
        backButton.on('pointerdown', () => {
            this.scene.stop();
            this.scene.wake('Start');
        });

        // Toggle de som
        soundOn.on('pointerdown', () => {
            this.soundOff = !this.soundOff;
            soundOn.setTexture(this.soundOff ? 'soundOff' : 'soundOn');
            this.registry.set('soundOff', this.soundOff);
        });

        // Toggle de música
        musicOn.on('pointerdown', () => {
            this.musicOff = !this.musicOff;
            musicOn.setTexture(this.musicOff ? 'soundOff' : 'soundOn');
            this.registry.set('musicOff', this.musicOff);
        });

        // Ajusta tamanho dos elementos
        backButton.setScale(0.3);
        soundLabel.setScale(0.42);
        musicLabel.setScale(0.4);
        soundOn.setScale(0.3);
        musicOn.setScale(0.3);
    }
}
export default Options;