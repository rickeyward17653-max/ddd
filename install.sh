#!/usr/bin/env bash
set -Eeuo pipefail
trap 'echo "[INSTALL ERROR] line=$LINENO command=$BASH_COMMAND"; journalctl -u multi-panel-pro -n 120 --no-pager 2>/dev/null || true' ERR
APP=/opt/multi-panel-pro
REPO_URL=${REPO_URL:-}
TS=$(date +%Y%m%d%H%M%S)
IP=$(curl -fsS4 ifconfig.me 2>/dev/null || hostname -I | awk '{print $1}')
if [ "${EUID:-$(id -u)}" -ne 0 ]; then exec sudo REPO_URL="$REPO_URL" bash "$0" "$@"; fi
if ! grep -qi 'ubuntu' /etc/os-release; then echo 'Ubuntu required'; exit 1; fi
export DEBIAN_FRONTEND=noninteractive
mkdir -p "$APP" "$APP/data/logs" "$APP/sites" "$APP/backups" "$APP/releases"
apt-get update -y
apt-get install -y curl git rsync openssl jq expect unzip tar ca-certificates gnupg lsb-release nginx ufw
if ! command -v node >/dev/null || ! node -v | grep -q '^v20'; then
  curl -fsSL https://deb.nodesource.com/setup_20.x | bash -
  apt-get install -y nodejs
fi
if ! command -v docker >/dev/null; then
  apt-get remove -y docker.io docker-doc docker-compose docker-compose-v2 podman-docker containerd runc containerd.io docker-compose-plugin 2>/dev/null || true
  install -m 0755 -d /etc/apt/keyrings
  curl -fsSL https://download.docker.com/linux/ubuntu/gpg -o /etc/apt/keyrings/docker.asc
  chmod a+r /etc/apt/keyrings/docker.asc
  echo "deb [arch=$(dpkg --print-architecture) signed-by=/etc/apt/keyrings/docker.asc] https://download.docker.com/linux/ubuntu $(. /etc/os-release && echo "$VERSION_CODENAME") stable" > /etc/apt/sources.list.d/docker.list
  apt-get update -y
  apt-get install -y docker-ce docker-ce-cli containerd.io docker-buildx-plugin docker-compose-plugin
fi
systemctl enable --now docker nginx
SRC="$APP/releases/src-$TS"
if [ -n "$REPO_URL" ]; then git clone "$REPO_URL" "$SRC"; else SRC="$(cd "$(dirname "$0")" && pwd)"; fi
rsync -a --delete --exclude data --exclude sites --exclude backups "$SRC/backend" "$APP/"
rsync -a --delete "$SRC/frontend" "$APP/"
rsync -a --delete "$SRC/scripts" "$APP/"
rsync -a --delete "$SRC/systemd" "$APP/"
[ -f "$APP/data/env" ] || {
  ADMIN_PASS=$(openssl rand -base64 36 | tr -dc 'A-Za-z0-9@#%+=' | head -c 20)
  SESSION_SECRET=$(openssl rand -base64 64 | tr -dc 'A-Za-z0-9' | head -c 64)
  cat > "$APP/data/env" <<ENV
ADMIN_USER=admin
ADMIN_PASS=$ADMIN_PASS
SESSION_SECRET=$SESSION_SECRET
PORT=3000
HOST=127.0.0.1
NODE_ENV=production
ADMIN_PATH=/adminpanel/
APP_ROOT=$APP
ENV
  chmod 600 "$APP/data/env"
}
source "$APP/data/env"
cd "$APP/backend"
npm install --omit=dev
node --check src/server.js
node - <<NODE
const fs=require('fs'),bcrypt=require('bcryptjs'); const f='$APP/data/users.json'; const pass='$ADMIN_PASS'; if(!pass){throw new Error('ADMIN_PASS missing')}; let users=[]; try{users=JSON.parse(fs.readFileSync(f,'utf8'))}catch{}; if(!users.find(u=>u.username==='admin'&&u.passwordHash)){users=[{id:'admin',username:'admin',role:'Owner',passwordHash:bcrypt.hashSync(pass,12),createdAt:new Date().toISOString()},...users.filter(u=>u.username!=='admin')]; fs.writeFileSync(f,JSON.stringify(users,null,2));}
NODE
cd "$APP/frontend"
npm install
npm run build
test -f dist/index.html
rsync -a --delete dist/ "$APP/backend/public/"
cp "$APP/systemd/multi-panel-pro.service" /etc/systemd/system/multi-panel-pro.service
cp "$APP/backend/src/templates/nginx/panel.conf.template" /etc/nginx/sites-available/multi-panel-pro.conf
ln -sf /etc/nginx/sites-available/multi-panel-pro.conf /etc/nginx/sites-enabled/multi-panel-pro.conf
rm -f /etc/nginx/sites-enabled/default
nginx -t
ufw allow 22/tcp || true
ufw allow 80/tcp || true
ufw allow 443/tcp || true
ufw --force enable || true
for s in cpanel-update cpanel-backup cpanel-status cpanel-clean cpanel-repair cpanel-security cyberpanel-install-safe cyberpanel-repair cyberpanel-reset-password mpp; do chmod +x "$APP/scripts/$s"; done
ln -sf "$APP/scripts/cpanel-update" /usr/local/bin/multi-panel-update
ln -sf "$APP/scripts/cpanel-backup" /usr/local/bin/multi-panel-backup
ln -sf "$APP/scripts/cpanel-status" /usr/local/bin/multi-panel-status
ln -sf "$APP/scripts/cpanel-clean" /usr/local/bin/multi-panel-clean
ln -sf "$APP/scripts/cpanel-repair" /usr/local/bin/multi-panel-repair
ln -sf "$APP/scripts/cpanel-update" /usr/local/bin/cpanel-update
ln -sf "$APP/scripts/cpanel-backup" /usr/local/bin/cpanel-backup
ln -sf "$APP/scripts/cpanel-status" /usr/local/bin/cpanel-status
ln -sf "$APP/scripts/mpp" /usr/local/bin/mpp
systemctl daemon-reload
systemctl enable multi-panel-pro
systemctl restart multi-panel-pro
sleep 2
curl -fsS http://127.0.0.1:3000/health >/dev/null || { journalctl -u multi-panel-pro -n 150 --no-pager; exit 1; }
curl -fsS http://127.0.0.1/adminpanel/ >/dev/null || { nginx -t; journalctl -u nginx -n 80 --no-pager; exit 1; }
LOGIN="$APP/data/login-info.txt"
cat > "$LOGIN" <<INFO
Multi Panel Pro Website
Admin URL: http://$IP/adminpanel/
Username: admin
Password: $ADMIN_PASS
CyberPanel URL: https://$IP:8090
CyberPanel status: optional/not installed
Commands:
multi-panel-status
multi-panel-update
multi-panel-backup
multi-panel-repair
journalctl -u multi-panel-pro -n 120 --no-pager
INFO
chmod 600 "$LOGIN"
cat "$LOGIN"
(sleep 30; rm -f "$LOGIN") >/dev/null 2>&1 &
