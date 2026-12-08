# Deploy

Every push to `main` runs `.github/workflows/deploy.yml`: GitHub builds the site, copies the
standalone server to the VPS over SSH, and restarts it. nginx sits in front and handles HTTPS.

```
push → GitHub Actions (npm ci, lint, build) → rsync to /srv/portfolio → systemctl restart portfolio
browser → nginx :443 → node server.js on 127.0.0.1:3000
```

Commands below assume Ubuntu or Debian. Replace `example.com` with your domain and
`SERVER_IP` with the server's IP.

## One-time server setup

### 1. Log in and update

```bash
ssh root@SERVER_IP
apt update && apt upgrade -y
```

(If you log in as a non-root sudo user, put `sudo` in front of the commands below.)

### 2. Install Node 22, nginx, rsync

```bash
curl -fsSL https://deb.nodesource.com/setup_22.x | bash -
apt install -y nodejs nginx rsync
node -v   # should print v22.x
```

Check the CPU with `uname -m`. CI builds on `x86_64`; if the server prints `aarch64`, say so,
since the image library (`sharp`) is built for the CI machine's architecture.

### 3. Create a deploy user and the app folder

```bash
adduser --disabled-password --gecos "" deploy
mkdir -p /srv/portfolio /home/deploy/.ssh
chown deploy:deploy /srv/portfolio
```

### 4. Give CI its own SSH key

On **your laptop** (not the server), make a key just for CI, with no passphrase:

```bash
ssh-keygen -t ed25519 -f ~/.ssh/portfolio_deploy -N "" -C "github-actions"
cat ~/.ssh/portfolio_deploy.pub
```

Back **on the server**, paste that public key line in:

```bash
nano /home/deploy/.ssh/authorized_keys
chown -R deploy:deploy /home/deploy/.ssh
chmod 700 /home/deploy/.ssh && chmod 600 /home/deploy/.ssh/authorized_keys
```

Test from your laptop: `ssh -i ~/.ssh/portfolio_deploy deploy@SERVER_IP` should log in
without a password.

### 5. Let `deploy` restart the app (and nothing else)

```bash
echo 'deploy ALL=(root) NOPASSWD: /usr/bin/systemctl restart portfolio' > /etc/sudoers.d/portfolio
chmod 440 /etc/sudoers.d/portfolio
visudo -c   # must say "parsed OK"
```

### 6. Secrets and systemd service

The contact form needs the iCloud mail settings. They live outside `/srv/portfolio`, which every
deploy wipes (`rsync --delete`):

```bash
cat > /etc/portfolio.env <<'EOF'
ICLOUD_USER=you@icloud.com
ICLOUD_APP_PASSWORD=xxxx-xxxx-xxxx-xxxx
ICLOUD_FROM=you@icloud.com
CONTACT_TO=you@example.com
EOF
chown root:deploy /etc/portfolio.env && chmod 640 /etc/portfolio.env
```

```bash
cat > /etc/systemd/system/portfolio.service <<'EOF'
[Unit]
Description=Portfolio (Next.js)
After=network.target
StartLimitIntervalSec=0

[Service]
User=deploy
WorkingDirectory=/srv/portfolio
ExecStart=/usr/bin/node server.js
Environment=NODE_ENV=production PORT=3000 HOSTNAME=127.0.0.1
EnvironmentFile=/etc/portfolio.env
Restart=always
RestartSec=3

[Install]
WantedBy=multi-user.target
EOF
systemctl daemon-reload
systemctl enable portfolio
```

It starts on the first deploy; there's no `server.js` to run yet.

### 7. nginx

```bash
cat > /etc/nginx/sites-available/portfolio <<'EOF'
server {
    listen 80;
    server_name example.com www.example.com;

    location / {
        proxy_pass http://127.0.0.1:3000;
        proxy_http_version 1.1;
        proxy_set_header Host $host;
        proxy_set_header X-Real-IP $remote_addr;
        proxy_set_header X-Forwarded-For $proxy_add_x_forwarded_for;
        proxy_set_header X-Forwarded-Proto $scheme;
        proxy_set_header Upgrade $http_upgrade;
        proxy_set_header Connection "upgrade";
    }
}
EOF
ln -s /etc/nginx/sites-available/portfolio /etc/nginx/sites-enabled/
rm -f /etc/nginx/sites-enabled/default
nginx -t && systemctl reload nginx
```

### 8. Firewall

```bash
ufw allow OpenSSH
ufw allow 'Nginx Full'
ufw enable
```

Allow OpenSSH **before** enabling, or you lock yourself out.

### 9. HTTPS

Needs DNS already pointing at the server (`dig +short example.com` prints `SERVER_IP`).

```bash
apt install -y certbot python3-certbot-nginx
certbot --nginx -d example.com -d www.example.com --redirect
```

Certbot renews on its own; `certbot renew --dry-run` checks that.

## GitHub secrets

Repo → Settings → Secrets and variables → Actions → New repository secret:

| Name | Value |
|------|-------|
| `SSH_HOST` | `SERVER_IP` |
| `SSH_USER` | `deploy` |
| `SSH_KEY` | full contents of `~/.ssh/portfolio_deploy` (the private one, no `.pub`) |
| `SSH_KNOWN_HOSTS` | output of `ssh-keyscan SERVER_IP` run on your laptop |

Also add a repository **variable** (same page, "Variables" tab) named `SITE_URL`, e.g.
`https://example.com`. The build bakes it into canonical URLs, link previews, `robots.txt` and the sitemap.

## First deploy

Push to `main`, or Actions tab → Deploy → Run workflow. Then on the server:

```bash
systemctl status portfolio     # active (running)
journalctl -u portfolio -n 50  # app logs
curl -I http://127.0.0.1:3000  # 200
```

## Afterwards: turn off password login

Once key login works for your own user, edit `/etc/ssh/sshd_config`, set
`PasswordAuthentication no`, then `systemctl restart ssh`. Keep your current session open
and test a new login before closing it.

## games.example.com (second site, same app)

`proxy.ts` makes `games.<domain>` serve only `/games`, and the main domain redirect `/games` to it.
Next can't rewrite `/` to `/games` itself behind nginx, so nginx does it.

1. DNS: `A` record `games` -> `SERVER_IP`.
2. Add `/etc/nginx/sites-available/games`, link it into `sites-enabled`, then `nginx -t && systemctl reload nginx`.
   The `Host` header must reach Next: `proxy.ts` tells the two sites apart by it.

```nginx
server {
    listen 80;
    server_name games.example.com;

    proxy_http_version 1.1;
    proxy_set_header Host $host;
    proxy_set_header X-Real-IP $remote_addr;
    proxy_set_header X-Forwarded-For $proxy_add_x_forwarded_for;
    proxy_set_header X-Forwarded-Proto $scheme;
    proxy_set_header Upgrade $http_upgrade;
    proxy_set_header Connection "upgrade";

    # The root shows the games page; /games itself is not a public URL here.
    location = /      { proxy_pass http://127.0.0.1:3000/games; }
    location = /games { return 301 /; }
    location /        { proxy_pass http://127.0.0.1:3000; }
}
```

3. HTTPS: `certbot --nginx -d games.example.com --redirect`. Certbot adds its own `listen 443` block;
   check it kept the three `location` lines.
