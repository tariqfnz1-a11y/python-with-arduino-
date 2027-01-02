# Put this file in the same folder as your program. Change COM3 to your port.
import serial, time

_port = serial.Serial("COM3", 9600, timeout=1)
time.sleep(2)

def led_on():
    _port.write(b"1")

def led_off():
    _port.write(b"0")

def _read():
    _port.write(b"?")
    return _port.readline().decode().strip().split(",")

def button_pressed():
    return _read()[0] == "1"

def light():
    return int(_read()[1])

def close():
    _port.close()
