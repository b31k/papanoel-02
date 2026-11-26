namespace SpriteKind {
    export const trofeo = SpriteKind.create()
    export const plataforma = SpriteKind.create()
}
// COLISIÓN DEL JUGADOR CON LAS PLATAFORMAS
sprites.onOverlap(SpriteKind.Player, SpriteKind.plataforma, function (sprite, otherSprite) {
    if (sprite.vy >= 0 && sprite.bottom <= otherSprite.top + 16) {
        sprite.bottom = otherSprite.top
        sprite.vy = 0
        sprite.ay = 0
        enPlataforma = true
        plataformaActual = otherSprite
    }
})
// CREACIÓN DE TODAS LAS PLATAFORMAS
function poner_plataformas () {
    plata(1116, 1190, 220, 220, 50)
    plata(839, 880, 264, 264, 50)
}
// FUNCIÓN PARA CREAR UNA PLATAFORMA
function plata (x0: number, xMax: number, y0: number, yMax: number, velocidad: number) {
    nuevaPlataforma = sprites.create(img`
        ...6666666666......6666666666...
        .66777777777766..66777777777766.
        .67777777777776..67777777777776.
        67777777777777766777777777777776
        67777777777777766777777777777776
        67677777777776766767777777777676
        86777777777777688677777777777768
        87777777777777788777777777777778
        67677767777677766767776777767776
        68677677767766866867767776776686
        86676677666766688667667766676668
        86866676666686688686667666668668
        88668666866688888866866686668888
        .e688866886888e..e688866886888e.
        ..eff868ff88e8....eff868ff88e8..
        ...eeefffeeee......eeefffeeee...
        `, SpriteKind.plataforma)
    nuevaPlataforma.setPosition(x0, y0)
    // Guardar los límites individuales de cada plataforma
    sprites.setDataNumber(nuevaPlataforma, "minX", Math.min(x0, xMax))
    sprites.setDataNumber(nuevaPlataforma, "maxX", Math.max(x0, xMax))
    sprites.setDataNumber(nuevaPlataforma, "minY", Math.min(y0, yMax))
    sprites.setDataNumber(nuevaPlataforma, "maxY", Math.max(y0, yMax))
    // Movimiento horizontal
    if (x0 < xMax) {
        nuevaPlataforma.vx = velocidad
    } else if (x0 > xMax) {
        nuevaPlataforma.vx = 0 - velocidad
    } else {
        nuevaPlataforma.vx = 0
    }
    // Movimiento vertical
    if (y0 < yMax) {
        nuevaPlataforma.vy = velocidad
    } else if (y0 > yMax) {
        nuevaPlataforma.vy = 0 - velocidad
    } else {
        nuevaPlataforma.vy = 0
    }
}
// ANIMACIÓN DEL JUGADOR
controller.right.onEvent(ControllerButtonEvent.Pressed, function () {
    animation.runImageAnimation(
    mySprite,
    [img`
        . . . . . . e 1 1 e . . . . . . 
        . . . . . e e 1 1 e e e e . . . 
        . . . . e e 2 e e 2 2 f e e . . 
        . . . . e f 2 2 2 2 f 2 2 e . . 
        . . . . e 2 f 2 2 2 2 2 2 e . . 
        . . . . 1 1 1 1 1 1 1 1 1 1 . . 
        . . . . e f f f f f f f f e . . 
        . . . . e f d f d 1 b f d e . . 
        . . . . e d d d d 1 b d d e . . 
        . . . . e d d d d d d d d e e . 
        . . . e 6 6 1 1 1 1 1 1 1 6 6 e 
        . . . e d f 6 1 6 6 6 6 6 f d e 
        . . . . e e 6 6 6 6 6 6 6 e e . 
        . . . . . e b b b b b b b e . . 
        . . . . . e 2 2 e e e 2 2 e . . 
        . . . . . e f 4 e . e 4 e e . . 
        `,img`
        . . . . . . b 1 1 b . . . . . . 
        . . . . . b b 1 1 b b b b . . . 
        . . . . b b 2 b b 2 2 f b b . . 
        . . . . b f 2 2 2 2 f 2 2 b . . 
        . . . . b 2 f 2 2 2 2 2 2 b . . 
        . . . . 1 1 1 1 1 1 1 1 1 1 . . 
        . . . . b f f f f f f f f b . . 
        . . . . b d f d f 1 b d f b . . 
        . . . . b d d d d 1 b d d b . . 
        . . . . b d d d d d d d d b b . 
        . . . b 6 6 1 1 1 1 1 1 1 6 6 b 
        . . . b d f 6 1 6 6 6 6 6 f d b 
        . . . . b b 6 6 6 6 6 6 6 b b . 
        . . . . . b b b b b b b b b . . 
        . . . . . . . b 2 2 b . . . . . 
        . . . . . . . b 4 f b . . . . . 
        `],
    200,
    false
    )
})
// SALTO DEL JUGADOR
controller.up.onEvent(ControllerButtonEvent.Pressed, function () {
    if (mySprite.isHittingTile(CollisionDirection.Bottom) || enPlataforma) {
        mySprite.vy = -250
        mySprite.ay = 410
        enPlataforma = false
        plataformaActual = null
    }
})
// CREACIÓN DE TODOS LOS ENEMIGOS
function poner_enemigos () {
    for (let value of tiles.getTilesByType(assets.tile`enemigo`)) {
        enemigo = sprites.create(assets.image`esqueleto_fijo`, SpriteKind.Enemy)
        tiles.placeOnTile(enemigo, value)
        enemigo.vx = -70
        enemigo.ay = 300
        tiles.setTileAt(value, assets.tile`baseTransparency16`)
    }
}
// CONSEGUIR EL TROFEO
sprites.onOverlap(SpriteKind.Player, SpriteKind.trofeo, function (sprite, otherSprite) {
    game.gameOver(true)
})
let maxY = 0
let minY = 0
let maxX = 0
let minX = 0
let enemigo: Sprite = null
let nuevaPlataforma: Sprite = null
let enPlataforma = false
let mySprite: Sprite = null
// VARIABLES
let plataformaActual: Sprite = null
// INICIO DEL JUEGO
effects.none.startScreenEffect(5000)
effects.none.startScreenEffect()
tiles.setCurrentTilemap(tilemap`nivel 1`)
// CREACIÓN DEL JUGADOR
mySprite = sprites.create(assets.image`papa noel`, SpriteKind.Player)
mySprite.ay = 400
controller.moveSprite(mySprite, 100, 0)
scene.cameraFollowSprite(mySprite)
// CREACIÓN DEL TROFEO
let trofeo2 = sprites.create(img`
    . . . . . . . b b . . . . . . . 
    . . . . . . b d d b . . . . . . 
    . . . . . b d 5 5 d b . . . . . 
    . . . . b b 5 5 5 5 b b . . . . 
    . . . . b 5 5 5 5 5 5 b . . . . 
    b b b b b 5 5 5 5 1 1 d b b b b 
    b 5 5 5 5 5 5 5 5 1 1 1 5 5 5 b 
    b d d 5 5 5 5 5 5 1 1 1 5 d d b 
    . b d d 5 5 5 5 5 5 5 5 d d b . 
    . . b b 5 5 5 5 5 5 5 5 b b . . 
    . . b b 5 5 5 5 5 5 5 5 b b . . 
    . . b 5 5 5 5 d d 5 5 5 5 b . . 
    . . b 5 5 d b b b b d 5 5 b . . 
    . . b 5 d b b b b b b d 5 b . . 
    . . b b b b . . . . b b b b . . 
    . . . . . . . . . . . . . . . . 
    `, SpriteKind.trofeo)
trofeo2.setPosition(1653, 248)
// COLOCAR PLATAFORMAS Y ENEMIGOS
poner_plataformas()
poner_enemigos()
// MOVIMIENTO DE TODOS LOS ENEMIGOS
game.onUpdate(function () {
    for (let enemigo2 of sprites.allOfKind(SpriteKind.Enemy)) {
        if (mySprite.x < enemigo2.x) {
            enemigo2.vx = -20
        } else if (mySprite.x > enemigo2.x) {
            enemigo2.vx = 20
        } else {
            enemigo2.vx = 0
        }
    }
})
// MOVIMIENTO DE TODAS LAS PLATAFORMAS
game.onUpdate(function () {
    for (let plataforma2 of sprites.allOfKind(SpriteKind.plataforma)) {
        minX = sprites.readDataNumber(plataforma2, "minX")
        maxX = sprites.readDataNumber(plataforma2, "maxX")
        minY = sprites.readDataNumber(plataforma2, "minY")
        maxY = sprites.readDataNumber(plataforma2, "maxY")
        // Rebote horizontal
        if (minX != maxX) {
            if (plataforma2.x >= maxX) {
                plataforma2.x = maxX
                plataforma2.vx = 0 - Math.abs(plataforma2.vx)
            } else if (plataforma2.x <= minX) {
                plataforma2.x = minX
                plataforma2.vx = Math.abs(plataforma2.vx)
            }
        }
        // Rebote vertical
        if (minY != maxY) {
            if (plataforma2.y >= maxY) {
                plataforma2.y = maxY
                plataforma2.vy = 0 - Math.abs(plataforma2.vy)
            } else if (plataforma2.y <= minY) {
                plataforma2.y = minY
                plataforma2.vy = Math.abs(plataforma2.vy)
            }
        }
    }
})
// MOVIMIENTO DEL JUGADOR SOBRE LAS PLATAFORMAS
game.onUpdate(function () {
    if (enPlataforma && plataformaActual != null) {
        mySprite.x += plataformaActual.vx * game.eventContext().deltaTime
        mySprite.bottom = plataformaActual.top
        if (mySprite.right < plataformaActual.left || mySprite.left > plataformaActual.right) {
            mySprite.ay = 400
            enPlataforma = false
            plataformaActual = null
        }
    }
    // CAÍDA AL VACÍO
    if (mySprite.bottom >= 320) {
        game.gameOver(false)
    }
})
