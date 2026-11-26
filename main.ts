input.onButtonPressed(Button.A, function () {
    radio.sendString("adio")
})
radio.onReceivedString(function (receivedString) {
    if (receivedString == "adio") {
        basic.showIcon(IconNames.Meh)
    } else {
        basic.showIcon(IconNames.Surprised)
    }
})
input.onButtonPressed(Button.B, function () {
    radio.sendString("uola")
})
radio.setGroup(1)
basic.showIcon(IconNames.Happy)
