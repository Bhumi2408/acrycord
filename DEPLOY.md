# Deploying Acrycord on the GoDaddy VPS

These steps are for a VPS running **Ubuntu 22.04 or 24.04**. All commands run on the server as `root` (or with `sudo`).

## How content stays safe

| What | Where on the server | Touched by a deploy? |
|---|---|---|
| Website code | `/var/www/acrycord/releases/<date>/` (`current` points to the live one) | Yes, replaced every deploy |
| Content edited in the admin (colours, products, weaves, contact) | MongoDB, database `acrycord` | **Never** |
| Photos uploaded in the admin | `/var/www/acrycord/shared/uploads/` | **Never** |
| Passwords and settings | `/var/www/acrycord/shared/.env.local` | **Never** |

More safety:

- The database is filled from `data/site.json` only once, when it is empty. After that it is never overwritten.
- A deploy builds the new version in its own folder. The live site switches only after the new version has built **and** started. If anything fails, the old version keeps running.
- `deploy/backup.sh` backs up the database and photos every night and keeps 30 days.

## What you need

- The VPS IP address and root SSH access (GoDaddy → My Products → VPS).
- Access to the domain's DNS (GoDaddy → Domains → DNS).
- Admin access to the GitHub repository.

---

## One-time setup

### 1. Point the domain to the VPS

In GoDaddy DNS, set:

- an **A** record `@` → the VPS IP;
- a **CNAME** record `www` → `@`.

Changes can take a few minutes to a few hours.

### 2. Log in and install the basics

```bash
ssh root@YOUR_VPS_IP

apt update && apt upgrade -y
apt install -y git curl nginx ufw gnupg

# Node.js 22
curl -fsSL https://deb.nodesource.com/setup_22.x | bash -
apt install -y nodejs
npm install -g pm2
```

If the VPS has **2 GB RAM or less**, add swap so the build doesn't run out of memory:

```bash
fallocate -l 2G /swapfile && chmod 600 /swapfile && mkswap /swapfile && swapon /swapfile
echo '/swapfile none swap sw 0 0' >> /etc/fstab
```

### 3. Install MongoDB

```bash
curl -fsSL https://www.mongodb.org/static/pgp/server-8.0.asc | gpg -o /usr/share/keyrings/mongodb-server-8.0.gpg --dearmor
echo "deb [ arch=amd64,arm64 signed-by=/usr/share/keyrings/mongodb-server-8.0.gpg ] https://repo.mongodb.org/apt/ubuntu $(lsb_release -cs)/mongodb-org/8.0 multiverse" > /etc/apt/sources.list.d/mongodb-org-8.0.list
apt update && apt install -y mongodb-org
systemctl enable --now mongod

mongosh --quiet --eval 'db.runCommand({ ping: 1 })'   # should print { ok: 1 }
```

MongoDB listens only on `127.0.0.1`, so it can't be reached from the internet. Keep it that way.

### 4. Create the folders

```bash
mkdir -p /var/www/acrycord/releases /var/www/acrycord/shared/uploads
```

### 5. Let the server read the GitHub repository

```bash
ssh-keygen -t ed25519 -f ~/.ssh/acrycord_deploy -N ""
cat ~/.ssh/acrycord_deploy.pub
```

1. Copy the printed key.
2. In GitHub, open the repository → **Settings → Deploy keys → Add deploy key**.
3. Paste the key and leave "Allow write access" **off**.

Then, on the server:

```bash
cat >> ~/.ssh/config <<'EOF'
Host github.com
  IdentityFile ~/.ssh/acrycord_deploy
EOF

ssh -T git@github.com    # answer "yes"; it should say "successfully authenticated"

# the repository's SSH address (GitHub → Code → SSH)
echo "git@github.com:OWNER/acrycord.git" > /var/www/acrycord/shared/repo
```

### 6. Settings file

Generate a secret, then create the settings file and protect it:

```bash
node -e "console.log(require('crypto').randomBytes(32).toString('hex'))"   # copy the output

nano /var/www/acrycord/shared/.env.local
```

```
ADMIN_PASSWORD=choose-a-strong-password
ADMIN_SECRET=paste-the-generated-secret
MONGODB_URI=mongodb://127.0.0.1:27017
UPLOAD_DIR=/var/www/acrycord/shared/uploads
```

```bash
chmod 600 /var/www/acrycord/shared/.env.local
```

### 7. First deploy

```bash
git clone --depth 1 "$(cat /var/www/acrycord/shared/repo)" /tmp/acrycord-setup
bash /tmp/acrycord-setup/deploy/deploy.sh
rm -rf /tmp/acrycord-setup

pm2 startup systemd   # run the command it prints, so the site starts after a reboot
pm2 save
```

The deploy ends with `Done. … is live.`

### 8. nginx

```bash
cp /var/www/acrycord/current/deploy/nginx.conf /etc/nginx/sites-available/acrycord
nano /etc/nginx/sites-available/acrycord     # replace example.com with your domain (2 places)
ln -s /etc/nginx/sites-available/acrycord /etc/nginx/sites-enabled/
rm -f /etc/nginx/sites-enabled/default
nginx -t && systemctl reload nginx
```

### 9. Firewall

```bash
ufw allow OpenSSH
ufw allow 'Nginx Full'
ufw enable
```

### 10. HTTPS

Do this once the domain points to the VPS (step 1):

```bash
apt install -y certbot python3-certbot-nginx
certbot --nginx -d yourdomain.com -d www.yourdomain.com
```

The admin login works only over **https**, because the login cookie is secure.

### 11. Nightly backups

```bash
crontab -e
```

Add this line:

```
30 2 * * * bash /var/www/acrycord/current/deploy/backup.sh >> /var/log/acrycord-backup.log 2>&1
```

Test the backup once by hand:

```bash
bash /var/www/acrycord/current/deploy/backup.sh
```

### 12. Check

1. Open `https://yourdomain.com`.
2. Open `https://yourdomain.com/admin` and log in.
3. Add a test product with a photo. It appears on the site immediately.
4. Remove the test product.

---

## Updating the website

1. Push the code changes to GitHub.
2. On the server, run:

   ```bash
   bash /var/www/acrycord/current/deploy/deploy.sh
   ```

The site keeps running during the build. It's unavailable only for a few seconds while the new version starts. Content and photos are not affected.

## If something goes wrong

**See the logs:**

```bash
pm2 logs acrycord --lines 100
```

**Go back to an earlier version** (the last 3 are kept):

```bash
ls /var/www/acrycord/releases
OLD=/var/www/acrycord/releases/PUT-FOLDER-NAME-HERE
pm2 delete acrycord
pm2 start $OLD/node_modules/next/dist/bin/next --name acrycord --cwd $OLD --interpreter node -- start -p 3000 -H 127.0.0.1
ln -sfn $OLD /var/www/acrycord/current
pm2 save
```

**Restore a backup** (replaces the current content and photos):

```bash
ls /var/backups/acrycord
mongorestore --gzip --drop --archive=/var/backups/acrycord/db-DATE.archive.gz
tar -xzf /var/backups/acrycord/uploads-DATE.tar.gz -C /var/www/acrycord/shared
```

## Never

- Delete or move `/var/www/acrycord/shared`.
- Change `UPLOAD_DIR` or `MONGODB_DB` after the site is live. The site would look in an empty place.
- Run `npm run build` by hand inside `current`. Always use `deploy.sh`.
- Open MongoDB's port 27017 in the firewall.

## Local development

`.env.local` on your computer uses your local MongoDB and the `uploads/` folder in the project, which git ignores. The server's database starts from `data/site.json` in the repository.

Content changed in your local admin does **not** go to the live site. Make content changes in the live admin.
