namespace SpriteKind {
    export const trofeo = SpriteKind.create()
    export const Platform = SpriteKind.create()
    export const Tope = SpriteKind.create()
    export const punto = SpriteKind.create()
    export const punto1 = SpriteKind.create()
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
        // COMPROBAR SI CAE AL VACÍO
        if (enemigo2.bottom >= 320) {
            sprites.destroy(enemigo2, effects.disintegrate, 500)
        }
    }
    // COMPROBAR SI CAE AL VACÍO
    if (mySprite.bottom >= 440) {
        game.gameOver(false)
        music.play(music.createSong(hex`00ba000408060302001c000c960064006d019001000478002c010000640032000000000a06000506008000a000010c03001c0001dc00690000045e01000400000000000000000000056400010400033100100020000224182000300002201430004100021d11500060000225196000700002a19570008000021e128000a000021d1106001c00010a006400f401640000040000000000000000000000000000000002d00000000800022c300800100002252910001800022c301800200002252920002800022c302800300002252930003800022c30380040000225294000480002313548005000022a2e5000580002313558006000022a2e6000680003313c3568007000022aad7000780002303a78007e00032aad3680009e000525292c30359e009f000224b49f00a10002a333a100a2000222b2a200a30002a131a300a500022030a500a600029fafa600a700021e2ea800a900021dada900aa00029c2caa00ac00021babac00ad00029a2aad00ae000219290250037f7f487f437f7f063b3d3e3b4d3f4f365836432d4f34465b4d5334344343413a344343413a`), music.PlaybackMode.UntilDone)
    }
}
// 4. ANIMACIÓN DEL JUGADOR
controller.right.onEvent(ControllerButtonEvent.Pressed, function () {
    characterAnimations.loopFrames(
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
    characterAnimations.rule(Predicate.Moving)
    )
})
// 4. ANIMACIÓN DEL JUGADOR
controller.left.onEvent(ControllerButtonEvent.Pressed, function () {
    characterAnimations.loopFrames(
    mySprite,
    [img`
        . . . . . . e 1 1 e . . . . . . 
        . . . e e e e 1 1 e e . . . . . 
        . . e e f 2 2 e e 2 e e . . . . 
        . . e 2 2 f 2 2 2 2 f e . . . . 
        . . e 2 2 2 2 2 2 f 2 e . . . . 
        . . 1 1 1 1 1 1 1 1 1 1 . . . . 
        . . e f f f f f f f f e . . . . 
        . . e d f b 1 d f d f e . . . . 
        . . e d d b 1 d d d d e . . . . 
        . e e d d d d d d d d e . . . . 
        e 6 6 1 1 1 1 1 1 1 6 6 e . . . 
        e d f 6 6 6 6 6 1 6 f d e . . . 
        . . e e 6 6 6 6 6 6 e e . . . . 
        . . e b b b b b b b e . . . . . 
        . . e 2 2 e e e 2 2 e . . . . . 
        . . e e 4 e . e 4 f e . . . . . 
        `,img`
        . . . . . . b 1 1 b . . . . . . 
        . . . b b b b 1 1 b b . . . . . 
        . . b b f 2 2 b b 2 b b . . . . 
        . . b 2 2 f 2 2 2 2 f b . . . . 
        . . b 2 2 2 2 2 2 f 2 b . . . . 
        . . 1 1 1 1 1 1 1 1 1 1 . . . . 
        . . b f f f f f f f f b . . . . 
        . . b f d b 1 f d f d b . . . . 
        . . b d d b 1 d d d d b . . . . 
        . b b d d d d d d d d b . . . . 
        b 6 6 1 1 1 1 1 1 1 6 6 b . . . 
        b d f 6 6 6 6 6 1 6 f d b . . . 
        . . b b 6 6 6 6 6 6 b b . . . . 
        . . b b b b b b b b b . . . . . 
        . . . . . b 2 2 b . . . . . . . 
        . . . . . b f 4 b . . . . . . . 
        `],
    200,
    characterAnimations.rule(Predicate.Moving)
    )
})
controller.A.onEvent(ControllerButtonEvent.Pressed, function () {
    game.reset()
})
controller.B.onEvent(ControllerButtonEvent.Pressed, function () {
    mySprite.setPosition(1500, 0)
})
scene.onOverlapTile(SpriteKind.Player, sprites.dungeon.hazardLava1, function (sprite, location) {
    info.changeLifeBy(-1)
})
controller.menu.onEvent(ControllerButtonEvent.Pressed, function () {
    tiles.placeOnRandomTile(mySprite, sprites.dungeon.hazardWater)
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
    }
}
scene.onOverlapTile(SpriteKind.Player, assets.tile`miMosaico0`, function (sprite, location) {
    info.changeScoreBy(info.score() + 15 * randint(0, 1))
    tiles.setTileAt(location, assets.tile`baseTransparency16`)
})
scene.onOverlapTile(SpriteKind.Player, assets.tile`trofeo`, function (sprite, location) {
    sprites.destroyAllSpritesOfKind(SpriteKind.Enemy)
    tiles.setCurrentTilemap(tilemap`nivel5`)
    // CREAR ELEMENTOS DEL NIVEL
    poner_plataformas()
    poner_enemigos()
})
scene.onOverlapTile(SpriteKind.Player, sprites.dungeon.collectibleRedCrystal, function (sprite, location) {
    info.changeScoreBy(10)
    tiles.setTileAt(location, assets.tile`baseTransparency16`)
})
sprites.onOverlap(SpriteKind.Player, SpriteKind.Enemy, function (sprite, otherSprite) {
    info.changeLifeBy(-1)
    pause(1000)
})
scene.onOverlapTile(SpriteKind.Player, assets.tile`coin`, function (sprite, location) {
    info.changeScoreBy(1)
    tiles.setTileAt(location, assets.tile`baseTransparency16`)
})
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
info.setScore(0)
info.setLife(3)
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
forever(function () {
    console.log(mySprite.x)
})
forever(function () {
    music.play(music.createSong(hex`005e010408130800001c00010a006400f401640000040000000000000000000000000005000004060010001400010f01001c000f05001202c102c201000405002800000064002800031400060200048a0008001000011810001800019a18004100019c48005000019c50005600011d58007e00019f88009000019f9000960001209800a4000122c800cf000122d000d8000124d800e000012508010f01012410011801012518012001012248014f01012450015801012558016001012288018f0101249001980101259801a0010127ac01b1010127b801d101012704001c00100500640000041e000004000000000000000000000000000a040004b40000000500019c08000c00019510001700019c18001c00019520002500011838003d00011840004500019f48004d00011878007d00011880008600019f88008e000118b800bd00011bc000c5000122c800ce00011bf400f500011bf800fd00011b00010701012208010e01011b38013d01011b40014601012248014f01011b78017e01011b80018601012288019201011ba001a6010120ac01b1010120b801d3010120e001e701011eec01f401011df8011802011b05001c000f0a006400f4010a0000040000000000000000000000000000000002b500a800ad000118b000b5000199b800be000118e800ed000118f000f6000199f800ff00011828012c0102a31830013701011838013d01011868016f01011870017701011878017d01011880018501011888018c0101999001930102a818a001a8010118ac01b4010118b801c4010118df01e00101abe001e10103181818e101e301029918eb01f2010118f801140201181402160201181602170201ad17021802012c1802190201ab19021a0202a6251a021c02029f2006001c00010a006400f40164000004000000000000000000000000000000000273010000080001ad0800100001a11000150001251800200001a82100290001242900310001a83200380001ab38003e0001a83f00460001184600500001a85000570001245800610001ab6100680001a868006f00012470007800011878007f0001248000880001ab8900900001a890009800012498009e0001aba000a8000127a800af0001abb000b7000118b800c00001abc000c8000118c800d00001abd000d8000127d800e0000118e000e80001abe800f0000118f000f80001abf800000101180001080101270801100101ab10011801011818011f01012720012801012728013001011830013801012a38013f01012740014801011848014f01012750015801011858016001012a60016701012768017001011870017801012778018001011880018801012a88018f01012790019801011898019f010118a001a701042c181818ac01b101042c181818b801d501042c181818e001e801042c181818ec01f201042c181818f401f801022c18f801150202181807001c00020a006400f401640000040000000000000000000000000000000003c90008000c00038995903000420003930c1847004800020c9348005000011871008400030c931888008f00030c9318b000b100020f16b100c200011bc700c8000116c800ce00020f1bf0000201030f161b08011001030f161b2f01410103160f1b46014e0103160f1b7001710102161b71018101010f88019701030f161ba201a7010314201bad01b201031b2014b701d901031b1420d901db01021b8edb01dc010195dc01dd010114dd01df010114df01e001011be001e4010120ec01f301031b1420f7011b0203201b1408001c000e050046006603320000040a002d0000006400140001320002010002d80000000700019008001000019510002000018920003200010c38004000010c40004800019348005100010c58006200011868007300010c88009000010c90009800019398009c00010ca000b100010fb800c000010fc000c8000116c800ce00010fd800e300011be800f000010f08010f01010f10011801011618011b01010f20013101010f38014001010f40014801011648014e01010f58016201011b68017201010f88019001010f90019801011698019c01010fa001a8010114ac01b5010114b801d9010114e001e8010112ec01f4010111f8011602010f09010e02026400000403780000040a000301000000640001c80000040100000000640001640000040100000000fa0004af00000401c80000040a00019600000414000501006400140005010000002c0104dc00000401fa0000040a0001c8000004140005d0076400140005d0070000c800029001f40105c201f4010a0005900114001400039001000005c201f4010500058403050032000584030000fa00049001000005c201f4010500058403c80032000584030500640005840300009001049001000005c201f4010500058403c80064000584030500c8000584030000f40105ac0d000404a00f00000a0004ac0d2003010004a00f0000280004ac0d9001010004a00f0000280002d00700040408070f0064000408070000c80003c800c8000e7d00c80019000e64000f0032000e78000000fa00032c01c8000ee100c80019000ec8000f0032000edc000000fa0003f401c8000ea901c80019000e90010f0032000ea4010000fa0001c8000004014b000000c800012c01000401c8000000c8000190010004012c010000c80002c800000404c8000f0064000496000000c80002c2010004045e010f006400042c010000640002c409000404c4096400960004f6090000f40102b80b000404b80b64002c0104f40b0000f401022003000004200300040a000420030000ea01029001000004900100040a000490010000900102d007000410d0076400960010d0070000c8002c020000040003060a0d040007000307090a08000c000403020c060c001000010f10001500050607090a0d18001a0004060d0c0e1c001f0002090a200026000303020628002b0002060c3000360004060a070938003a0002060d40004600040302060d48004c00040302060c500056000306070958005c00050302060c0d60006300010668006d000503020c060d7000770004060a070978007a0002060d8000880002060d88008c00040302060c9000950004060a07099800990001069c00a00003040d0aa000a60003030206a800ab0002060cb000b50004060a0709b800ba0002060dc000c600040302060dc800cc00040302060cd000d500040607090ad800dd000503020c060de000e2000106e800ed00050302060c0df000f6000406070a09f800f90002060dfc00fe0002070d0001040102060d0401070102070908010d010403020c0610011501050607090a0d18011a0103060d0c1c011f0102090a200126010303020628012b0102060c3001360104060a070938013a0102060d40014601040302060d48014c01040302060c500156010406070a0958015c01050302060c0d60016301010668016d010503020c060d7001770104060a070978017a0102060d8001880102060d88018c01040302060c9001950104060a07099c01a00103040d0aa001a401020307ac01b001020307b801c301020307d801da010106dc01de010106e001e401020307ec01f001020307f801fe010203070402060201060c020f0202060718021a020106015151515151515151515151515151515151515151515151044a4a4a4a4a4a4a4a4a4a4a4a4a4a4a4a4a4a4a4a4a4a4a4a4a4a4a4a4a4a056565656565656565656565656565656565656565656565656565656565067f7f7f7f7f7f7f7f7f7f7f7f7f7f7f7f7f7f7f7f7f7f7f7f7f7f7f7f7f7f7f7f7f7f7f7f7f7f7f7f7f7f7f7f7f7f7f7f7f7f7f7f7f7f7f7f7f7f7f0745454545454545454545454545454545454545454545454545454545085d5d5d5d5d5d5d5d5d5d5d5d5d5d5d5d5d5d5d5d5d5d5d5d5d5d5d5d5d5d5d5d5d5d5d5d097f4d7f4d654d607f4d65607f607f7f3b7f757f7f667f22447f3d794676767b6a2e746f21527f4d7f6544607f4d65607f607f7f3b7f757f7f667f44787f7f7d6a7f7f7f797f7f`), music.PlaybackMode.UntilDone)
})
