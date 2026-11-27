namespace SpriteKind {
    export const trofeo = SpriteKind.create()
    export const Platform = SpriteKind.create()
    export const Tope = SpriteKind.create()
}
// 1. CREAR PLATAFORMAS Y TOPES
function poner_plataformas () {
    // PLATAFORMAS MÓVILES
    for (let posicion of tiles.getTilesByType(assets.tile`miMosaico`)) {
        plataforma = sprites.create(img`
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
            `, SpriteKind.Platform)
        tiles.setWallAt(posicion, false)
        tiles.placeOnTile(plataforma, posicion)
        tiles.setTileAt(posicion, assets.tile`baseTransparency16`)
        plataforma.vx = 40
        plataforma.setFlag(SpriteFlag.BounceOnWall, true)
    }
    // TOPES INVISIBLES
    for (let posicion2 of tiles.getTilesByType(assets.tile`tope`)) {
        imagenTope = image.create(16, 16)
        imagenTope.fill(1)
        tope = sprites.create(imagenTope, SpriteKind.Tope)
        tiles.setWallAt(posicion2, false)
        tiles.placeOnTile(tope, posicion2)
        tiles.setTileAt(posicion2, assets.tile`baseTransparency16`)
        tope.setFlag(SpriteFlag.Invisible, true)
    }
}
// 3. ACTUALIZAR EL JUEGO
function actualizar_juego () {
    // MOVER AL JUGADOR CON LA PLATAFORMA
    if (plataformaActual != null) {
        mySprite.x += plataformaActual.x - plataformaX
        plataformaX = plataformaActual.x
        // COMPROBAR SI SALE POR UN LADO
        if (mySprite.right <= plataformaActual.left || mySprite.left >= plataformaActual.right) {
            plataformaActual = null
        }
    }
    // BUSCAR UNA PLATAFORMA AL CAER
    if (plataformaActual == null && mySprite.vy >= 0) {
        for (let plataforma2 of sprites.allOfKind(SpriteKind.Platform)) {
            tocaPlataforma = mySprite.right > plataforma2.left && mySprite.left < plataforma2.right
            caeEncima = piesAnteriores <= plataforma2.top && mySprite.bottom >= plataforma2.top
            if (tocaPlataforma && caeEncima) {
                plataformaActual = plataforma2
                plataformaX = plataforma2.x
                break;
            }
        }
    }
    // MANTENER AL JUGADOR ENCIMA
    if (plataformaActual != null) {
        mySprite.bottom = plataformaActual.top
        mySprite.vy = 0
    }
    // RECORDAR LA POSICIÓN DE LOS PIES
    piesAnteriores = mySprite.bottom
    // MOVER Y ANIMAR LOS ENEMIGOS
    for (let enemigo2 of sprites.allOfKind(SpriteKind.Enemy)) {
        // PAPÁ NOEL ESTÁ A LA IZQUIERDA
        if (mySprite.x < enemigo2.x) {
            enemigo2.vx = -20
            // CAMBIAR ANIMACIÓN SI MIRABA A LA DERECHA
            if (sprites.readDataNumber(enemigo2, "direccion") != -1) {
                sprites.setDataNumber(enemigo2, "direccion", -1)
                animation.runImageAnimation(
                enemigo2,
                assets.animation`myAnim_izq`,
                200,
                true
                )
            }
        } else {
            // PAPÁ NOEL ESTÁ A LA DERECHA
            enemigo2.vx = 20
            // CAMBIAR ANIMACIÓN SI MIRABA A LA IZQUIERDA
            if (sprites.readDataNumber(enemigo2, "direccion") != 1) {
                sprites.setDataNumber(enemigo2, "direccion", 1)
                animation.runImageAnimation(
                enemigo2,
                assets.animation`myAnim_dere`,
                200,
                true
                )
            }
        }
    }
    // COMPROBAR SI CAE AL VACÍO
    if (mySprite.bottom >= 320) {
        game.gameOver(false)
    }
}
// 4. ANIMACIÓN DEL JUGADOR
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
        . . . . e e 6 6 6 6 6 6 e e . . 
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
        . . . . b b 6 6 6 6 6 6 b b . . 
        . . . . . b b b b b b b b b . . 
        . . . . . . . b 2 2 b . . . . . 
        . . . . . . . b 4 f b . . . . . 
        `],
    200,
    false
    )
})
// 7. CONSEGUIR EL TROFEO
sprites.onOverlap(SpriteKind.Player, SpriteKind.trofeo, function (sprite, otroSprite) {
    game.gameOver(true)
})
// 5. SALTAR
controller.up.onEvent(ControllerButtonEvent.Pressed, function () {
    if (mySprite.isHittingTile(CollisionDirection.Bottom) || plataformaActual != null) {
        plataformaActual = null
mySprite.ay = 410
        mySprite.vy = -250
    }
})
// 6. REBOTAR CONTRA LOS TOPES
sprites.onOverlap(SpriteKind.Platform, SpriteKind.Tope, function (plataforma, tope) {
    if (plataforma.x < tope.x) {
        plataforma.right = tope.left
        plataforma.vx = -40
    } else {
        plataforma.left = tope.right
        plataforma.vx = 40
    }
})
// 2. CREAR ENEMIGOS ANIMADOS
function poner_enemigos () {
    for (let posicion3 of tiles.getTilesByType(assets.tile`enemigo`)) {
        enemigo = sprites.create(assets.image`esqueleto_fijo`, SpriteKind.Enemy)
        tiles.placeOnTile(enemigo, posicion3)
        tiles.setTileAt(posicion3, assets.tile`baseTransparency16`)
        enemigo.ay = 300
        // RECORDAR DIRECCIÓN INICIAL
        sprites.setDataNumber(enemigo, "direccion", 1)
        // ANIMACIÓN HACIA LA DERECHA
        animation.runImageAnimation(
        enemigo,
        assets.animation`myAnim_dere`,
        200,
        true
        )
    }
}
let enemigo: Sprite = null
let caeEncima = false
let tocaPlataforma = false
let plataformaX = 0
let tope: Sprite = null
let imagenTope: Image = null
let plataforma: Sprite = null
let piesAnteriores = 0
let mySprite: Sprite = null
let plataformaActual: Sprite = null
// 8. INICIO DEL JUEGO
tiles.setCurrentTilemap(tilemap`nivel1`)
// CREAR JUGADOR
mySprite = sprites.create(assets.image`papa noel`, SpriteKind.Player)
controller.moveSprite(mySprite, 100, 0)
mySprite.ay = 410
scene.cameraFollowSprite(mySprite)
// CREAR ELEMENTOS DEL NIVEL
poner_plataformas()
poner_enemigos()
piesAnteriores = mySprite.bottom
// ACTUALIZAR EL JUEGO
game.onUpdate(function () {
    actualizar_juego()
})
