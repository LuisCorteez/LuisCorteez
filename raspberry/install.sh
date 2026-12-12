#!/usr/bin/env bash
# ============================================================
#  Instala el CV en la Raspberry Pi y lo sirve con Nginx.
#  Uso:  bash install.sh https://github.com/TU-USUARIO/cv-futurista.git
# ============================================================
set -e

REPO_URL="${1:?Pasa la URL de tu repo: bash install.sh https://github.com/usuario/cv-futurista.git}"
DEST="/var/www/cv"

echo ">> Actualizando paquetes e instalando git + nginx..."
sudo apt update
sudo apt install -y git nginx

echo ">> Clonando repositorio en $DEST ..."
if [ -d "$DEST/.git" ]; then
  echo "   Ya existe, haciendo pull."
  sudo git -C "$DEST" pull
else
  sudo rm -rf "$DEST"
  sudo git clone "$REPO_URL" "$DEST"
fi
sudo chown -R "$USER":"$USER" "$DEST"

echo ">> Configurando Nginx..."
sudo tee /etc/nginx/sites-available/cv > /dev/null <<EOF
server {
    listen 80 default_server;
    listen [::]:80 default_server;
    root $DEST;
    index index.html;
    server_name _;

    # No servir la carpeta .git
    location ~ /\.git { deny all; }

    location / {
        try_files \$uri \$uri/ =404;
    }
}
EOF
sudo ln -sf /etc/nginx/sites-available/cv /etc/nginx/sites-enabled/cv
sudo rm -f /etc/nginx/sites-enabled/default
sudo nginx -t
sudo systemctl enable --now nginx
sudo systemctl reload nginx

echo ">> Programando actualización automática cada 5 minutos (cron)..."
chmod +x "$DEST/raspberry/update.sh"
( crontab -l 2>/dev/null | grep -v 'raspberry/update.sh' ; \
  echo "*/5 * * * * $DEST/raspberry/update.sh >> $HOME/cv-update.log 2>&1" ) | crontab -

IP=$(hostname -I | awk '{print $1}')
echo ""
echo "✅ Listo. Abre en tu red:  http://$IP"
