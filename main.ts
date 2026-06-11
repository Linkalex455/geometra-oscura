namespace SpriteKind {
    export const Item = SpriteKind.create()
    export const puntos = SpriteKind.create()
}
info.onCountdownEnd(function () {
    game.gameOver(false)
})
sprites.onOverlap(SpriteKind.Player, SpriteKind.puntos, function (sprite, otherSprite) {
    game.gameOver(true)
})
sprites.onOverlap(SpriteKind.Player, SpriteKind.Enemy, function (sprite, otherSprite) {
    sprites.destroyAllSpritesOfKind(SpriteKind.Player, effects.spray, 2000)
})
let mySprite3: Sprite = null
info.startCountdown(180)
tiles.setCurrentTilemap(tilemap`La leyenda de los cubos mágicos`)
let mySprite = sprites.create(assets.image`GD`, SpriteKind.Player)
controller.moveSprite(mySprite, 55, 55)
scene.cameraFollowSprite(mySprite)
let mySprite2 = sprites.create(img`
    . . . . . . . . . . . . . . . . 
    . . . . . . . . . . . . . . . . 
    . . . . . . . . . . . . . . . . 
    . . . . . . . . . . . . . . . . 
    . . . . 2 2 2 2 2 2 2 2 2 . . . 
    . . . . 2 1 1 f f f 1 1 2 . . . 
    . . . . 2 f f f f f f f 2 . . . 
    . . . . 2 1 1 f f f 1 1 2 . . . 
    . . . . 2 1 1 1 f 1 1 1 2 . . . 
    . . . . 2 2 2 1 f 1 2 2 2 . . . 
    . . . . . 2 2 1 f 1 2 2 . . . . 
    . . . . . . 2 1 f 1 2 . . . . . 
    . . . . . . 2 2 2 2 2 . . . . . 
    . . . . . . . . . . . . . . . . 
    . . . . . . . . . . . . . . . . 
    . . . . . . . . . . . . . . . . 
    `, SpriteKind.Enemy)
mySprite2.setVelocity(80, 70)
mySprite2.setBounceOnWall(true)
mySprite2.follow(mySprite, 35)
mySprite.setPosition(162, 123)
for (let índice = 0; índice <= 9; índice++) {
    mySprite3 = sprites.create(assets.image`llave 1`, SpriteKind.puntos)
}
game.showLongText("Bienvenido a Geometría Oscura, para ganar, debes encontrar la llave, hay enemigos que te perseguirán.", DialogLayout.Center)
game.showLongText("Pausa: Ñ", DialogLayout.Bottom)
game.showLongText("Moverse: WASD", DialogLayout.Bottom)
game.showLongText("A: S", DialogLayout.Bottom)
game.showLongText("B: Enter", DialogLayout.Bottom)
