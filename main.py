def on_right_pressed():
    characterAnimations.loop_frames(mySprite,
        assets.animation("""
            myAnim
            """),
        150,
        characterAnimations.rule(Predicate.MOVING))
controller.right.on_event(ControllerButtonEvent.PRESSED, on_right_pressed)

def on_up_pressed():
    if mySprite.is_hitting_tile(CollisionDirection.BOTTOM):
        mySprite.vy = -250
controller.up.on_event(ControllerButtonEvent.PRESSED, on_up_pressed)

mySprite: Sprite = None
effects.none.start_screen_effect(5000)
effects.none.start_screen_effect()
tiles.set_current_tilemap(tilemap("""
    nivel2
    """))
mySprite = sprites.create(assets.image("""
    papa noel
    """), SpriteKind.player)
mySprite.ay = 400
controller.move_sprite(mySprite, 100, 0)
scene.camera_follow_sprite(mySprite)