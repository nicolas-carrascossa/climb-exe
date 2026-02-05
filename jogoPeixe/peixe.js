var config = {
    type: Phaser.AUTO,
    width: 800,
    height: 600,

    scene: {
        preload: preload,
        create: create,
        update: update
    }
};

var game = new Phaser.Game(config);

var peixinho;

function preload() {
    this.load.image('mar', 'assets/bg_azul-escuro.png');

    this.load.image('logo', 'assets/logo-inteli_branco.png');

    this.load.image('peixe', 'assets/peixes/baiacu.png');

    this.load.image('coral', 'assets/Coral3.png')
}

function create() {
    this.add.image(400, 300, 'mar');

    this.add.image(400, 525, 'logo').setScale(0.5);

    this.add.image(120, 500, 'coral').setScale(0.7)

    peixinho = this.add.image(400, 300, 'peixe');

    peixinho.setFlip(true, false);
}

function update() {

    peixinho.x = this.input.x;
    peixinho.y = this.input.y;
    
}

var resposta = "Essa foi minha primeira experiência com código e foi incrível! Percebi que com algumas dúzias de linhas de comandos fui capaz de fazer um pequeno projeto muito bacana em que o peixe segue o meu mouse. Foi realmente uma experiência muito interessante e pretendo ter a chance de repeti-la mais vezes.";

console.log(resposta)



