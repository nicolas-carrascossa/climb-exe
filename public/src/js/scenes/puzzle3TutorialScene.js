class Puzzle3TutorialScene extends Phaser.Scene {
    constructor(data) {
        super({
            key: 'Puzzle3TutorialScene'
        });
    }
    init(data) {
        // Callback para ao final do tutorial
        this.onEnd = data.onEnd;
    }
    preload() {
        // Carrega pop-up do tutorial
        this.load.image('pop_up', './assets/img/pop_up_l3.png');
    }
    create() {
        // Fundo escuro
        this.add.rectangle(450, 255, 900, 510, 0x000000).setOrigin(0.5).setDepth(8);
        
        // Pop-up do tutorial
        this.add.image(450, 250, 'pop_up').setScale(0.3).setDepth(9);
    }
    update() {
        // Fecha ao pressionar Enter
        if(Phaser.Input.Keyboard.JustDown(this.input.keyboard.addKey('ENTER'))) {
            this.scene.stop();
            this.onEnd();
        }
    }

}

export default Puzzle3TutorialScene;