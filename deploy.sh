#!/usr/bin/env bash
# Run on the server: pulls the newest code, then serves it on its own port.
# Usage: bash deploy.sh [port]      (default 8084)
# Never edits existing sites.
set -euo pipefail
REPO="$(cd "$(dirname "${BASH_SOURCE[0]}")" && pwd)"
if [ "${1:-}" != "--pulled" ]; then
  git -C "$REPO" pull --ff-only
  exec bash "$REPO/deploy.sh" --pulled "${1:-8084}"
fi
PORT="${2:-8084}"
DIR=/var/www/retail-lex-ui; CONF=/etc/nginx/conf.d/retail-lex-ui.conf; UNIT=/etc/systemd/system/retail-lex-ui.service
[[ "$PORT" =~ ^[0-9]+$ ]] || { echo "Bad port"; exit 1; }
ours() { grep -qs "listen $PORT;" "$CONF" || grep -qs "http.server $PORT " "$UNIT"; }
busy() { ss -ltn 2>/dev/null | awk '{print $4}' | grep -qE "[:.]$PORT$" || (exec 3<>"/dev/tcp/127.0.0.1/$PORT") 2>/dev/null; }
if ! ours && busy; then
  echo "Port $PORT is already used by something else. Run again with another one, e.g. bash deploy.sh 8090"; exit 1
fi
mkdir -p /var/www
rm -rf "$DIR.new"; mkdir "$DIR.new"
git -C "$REPO" archive HEAD index.html data.js diagrams.js | tar -x -C "$DIR.new"; chmod -R a+rX "$DIR.new"
rm -rf "$DIR.old"; if [ -d "$DIR" ]; then mv "$DIR" "$DIR.old"; fi; mv "$DIR.new" "$DIR"
up() { for _ in 1 2 3 4 5 6; do curl -fsS -o /dev/null "http://127.0.0.1:$PORT/index.html" 2>/dev/null && return 0; sleep 1; done; return 1; }
done_ok=0
if command -v nginx >/dev/null && [ -d /etc/nginx/conf.d ] && nginx -t 2>/dev/null; then
  [ -f "$CONF" ] && cp "$CONF" "$CONF.bak"
  cat > "$CONF" <<NG
server {
    listen $PORT;
    server_name _;
    root $DIR;
    index index.html;
    add_header X-Robots-Tag "noindex, nofollow";
    location / { try_files \$uri \$uri/ =404; }
}
NG
  if nginx -t 2>/dev/null && { systemctl reload nginx 2>/dev/null || nginx -s reload; } && up; then
    done_ok=1; echo "Served by nginx on port $PORT"
  else
    rm -f "$CONF"; if [ -f "$CONF.bak" ]; then mv "$CONF.bak" "$CONF"; fi
    nginx -t 2>/dev/null && { systemctl reload nginx 2>/dev/null || nginx -s reload || true; }
  fi
  rm -f "$CONF.bak"
fi
if [ "$done_ok" = 0 ] && command -v python3 >/dev/null && command -v systemctl >/dev/null; then
  cat > "$UNIT" <<SV
[Unit]
Description=Retail-Lex UI preview
After=network.target
[Service]
DynamicUser=yes
ExecStart=$(command -v python3) -m http.server $PORT --directory $DIR
Restart=on-failure
[Install]
WantedBy=multi-user.target
SV
  systemctl daemon-reload; systemctl enable retail-lex-ui >/dev/null 2>&1; systemctl restart retail-lex-ui || true
  if up; then done_ok=1; echo "Served by a small service on port $PORT"
  else systemctl disable --now retail-lex-ui >/dev/null 2>&1 || true; rm -f "$UNIT"; systemctl daemon-reload || true; fi
fi
[ "$done_ok" = 1 ] || { echo "The page did not start. Nothing else on the server was changed."; exit 1; }
if command -v ufw >/dev/null && ufw status 2>/dev/null | grep -q "Status: active"; then ufw allow "$PORT/tcp" >/dev/null; echo "Opened port $PORT in ufw"; fi
if command -v firewall-cmd >/dev/null && firewall-cmd --state >/dev/null 2>&1; then firewall-cmd --permanent --add-port="$PORT/tcp" >/dev/null; firewall-cmd --reload >/dev/null; echo "Opened port $PORT in firewalld"; fi
echo "OK: version $(git -C "$REPO" log -1 --format='%h %s')"
