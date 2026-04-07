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
    upload() {
    }
    create() {
        this.add.text(450, 255, "Tutorial do Puzzle 3", { fontSize: '32px', fill: '#fff' }).setOrigin(0.5).setDepth(10);
        this.add.rectangle(450, 255, 700, 400, 0x990000).setOrigin(0.5).setDepth(9);
        this.add.text(450, 400, "Aperte ENTER para continuar", { fontSize: '16px', fill: '#fff', wordWrap: { width: 680 } }).setOrigin(0.5).setDepth(10);
    }
    update() {
        if(Phaser.Input.Keyboard.JustDown(this.input.keyboard.addKey('ENTER'))) {
            this.scene.stop();
            this.onEnd();
        }
    }

}

export default Puzzle3TutorialScene;