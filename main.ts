input.onButtonPressed(Button.A, function () {
    radio.sendString("adio")
    basic.showString("SENT")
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
radio.setGroup(1)
basic.showIcon(IconNames.Happy)
