I2C_LCD1602.i2cLcdInit(0)
I2C_LCD1602.i2cLcdBacklightOn()
basic.showIcon(IconNames.Heart)
basic.forever(function () {
    I2C_LCD1602.i2cLcdBacklightOn()
})
