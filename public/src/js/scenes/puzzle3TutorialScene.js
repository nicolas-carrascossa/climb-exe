class Puzzle3TutorialScene extends Phaser.Scene {
    constructor(data) {
        super({
            key: 'Puzzle3TutorialScene'
        });
    }
    init(data) {
        console.log(data);
        this.onEnd = data.onEnd;
    }
    preload() {
        this.load.image('pop_up', './assets/img/pop_up_l3.png');
    }
    create() {
        // this.add.text(450, 255, "Tutorial do Puzzle 3", { fontSize: '32px', fill: '#fff' }).setOrigin(0.5).setDepth(10);
        this.add.rectangle(450, 255, 900, 510, 0x000000).setOrigin(0.5).setDepth(8);
        this.add.image(450, 250, 'pop_up').setScale(0.3).setDepth(9);
    }
    update() {
        if(Phaser.Input.Keyboard.JustDown(this.input.keyboard.addKey('ENTER'))) {
            this.scene.stop();
            this.onEnd();
        }
    }

}

export default Puzzle3TutorialScene;