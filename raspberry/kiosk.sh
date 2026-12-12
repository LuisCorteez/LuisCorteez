#!/usr/bin/env bash
# OPCIONAL: muestra el CV a pantalla completa en un monitor conectado a la Raspberry.
# Requiere Raspberry Pi OS con escritorio.
# Para que arranque solo, agrega al autostart:
#   mkdir -p ~/.config/autostart
#   printf "[Desktop Entry]\nType=Application\nName=CV\nExec=/var/www/cv/raspberry/kiosk.sh\n" > ~/.config/autostart/cv.desktop

sleep 5
BROWSER=$(command -v chromium-browser || command -v chromium)
"$BROWSER" --kiosk --noerrdialogs --disable-infobars --incognito http://localhost
