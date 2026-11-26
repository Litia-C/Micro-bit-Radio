radio.onReceivedNumber(function (receivedNumber) {
    basic.showString("OK")
    basic.showNumber(dado)
    if (receivedNumber > dado) {
        basic.showIcon(IconNames.Angry)
    } else if (receivedNumber < dado) {
        basic.showIcon(IconNames.Happy)
    } else {
        basic.showIcon(IconNames.Meh)
    }
})
input.onButtonPressed(Button.A, function () {
    radio.sendString("adio")
    basic.showString("SENT")
})
input.onGesture(Gesture.Shake, function () {
    dado = randint(1, 6)
    radio.sendNumber(dado)
    basic.showString("SENT")
    basic.showNumber(dado)
})
radio.onReceivedString(function (receivedString) {
    if (receivedString == "adio") {
        basic.showString(receivedString)
        basic.showIcon(IconNames.Meh)
    } else {
        basic.showString(receivedString)
        basic.showIcon(IconNames.Surprised)
    }
})
input.onButtonPressed(Button.B, function () {
    radio.sendString("uola")
    basic.showString("SENT")
})
let dado = 0
dado = 1
radio.setGroup(1)
basic.showIcon(IconNames.Happy)
