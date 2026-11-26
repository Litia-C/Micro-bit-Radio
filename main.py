def on_received_number(receivedNumber):
    if receivedNumber > dado:
        basic.show_icon(IconNames.HAPPY)
    elif receivedNumber < dado:
        basic.show_icon(IconNames.HAPPY)
    else:
        basic.show_icon(IconNames.SAD)
radio.on_received_number(on_received_number)

def on_button_pressed_a():
    radio.send_string("adio")
    basic.show_string("SENT")
input.on_button_pressed(Button.A, on_button_pressed_a)

def on_gesture_shake():
    global dado
    dado = randint(1, 6)
    radio.send_number(dado)
input.on_gesture(Gesture.SHAKE, on_gesture_shake)

def on_received_string(receivedString):
    if receivedString == "adio":
        basic.show_string(receivedString)
        basic.show_icon(IconNames.MEH)
    else:
        basic.show_string(receivedString)
        basic.show_icon(IconNames.SURPRISED)
radio.on_received_string(on_received_string)

def on_button_pressed_b():
    radio.send_string("uola")
    basic.show_string("SENT")
input.on_button_pressed(Button.B, on_button_pressed_b)

dado = 0
dado = 1
radio.set_group(1)
basic.show_icon(IconNames.HAPPY)