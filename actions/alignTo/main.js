import Phaser from 'phaser'


class Example extends Phaser.Scene {
  constructor() {
    super();
  }

  preload() {
    this.load.image('red', 'https://cdn.jsdelivr.net/gh/photonstorm/phaser3-examples/public/assets/sprites/gem.png');
    this.load.image('blue', 'https://cdn.jsdelivr.net/gh/photonstorm/phaser3-examples/public/assets/sprites/columns-blue.png');

  }

  create() {
    const gems = [];

    gems.push(this.add.sprite(200, 300, 'red'));

    for (let i = 0; i < 8; i++) {
      gems.push(this.add.sprite(0, 0, 'blue'));
    }

    Phaser.Actions.AlignTo(gems, Phaser.Display.Align.RIGHT_CENTER);
  }
}

const config = {
  type: Phaser.AUTO,
  width: 800,
  height: 600,
  backgroundColor: '#2d2d2d',
  parent: 'phaser-example',
  scene: Example
};

new Phaser.Game(config);
