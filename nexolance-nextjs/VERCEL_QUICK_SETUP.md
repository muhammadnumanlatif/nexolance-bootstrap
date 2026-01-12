# ⚡ Vercel Quick Setup - Copy & Paste Ready

## 🎯 Essential Settings (Copy These Exactly)

### Build Settings
```
Framework Preset: Next.js
Root Directory: ./
Build Command: (leave empty - auto-detected)
Output Directory: (leave empty - auto-detected)
Install Command: (leave empty - auto-detected)
Node.js Version: 20.x
```

### Git Settings
```
Repository: muhammadnumanlatif/nexolance-bootstrap
Production Branch: pre-nextjs-backup
```

### Environment Variables (Add in Vercel Dashboard)
```bash
NEXT_PUBLIC_SITE_URL=https://your-domain.vercel.app
NEXT_PUBLIC_SITE_NAME=Nexolance
NEXT_PUBLIC_SITE_DESCRIPTION=Premium Digital Marketing & Web Solutions in Kansas
```

## 🌐 DNS Configuration (For Custom Domain)

### Root Domain (@)
```
Type: A
Name: @
Value: 76.76.21.21
TTL: 3600
```

### WWW Subdomain
```
Type: CNAME
Name: www
Value: cname.vercel-dns.com
TTL: 3600
```

## ✅ Pre-Deploy Checklist
- [ ] Repository: `nexolance-bootstrap` connected
- [ ] Branch: `pre-nextjs-backup` selected
- [ ] Node.js: 20.x selected
- [ ] Environment variables added
- [ ] Click "Deploy"

## 🚀 Deploy URL
After deployment, your site will be available at:
```
https://nexolance-nextjs.vercel.app
```
(or your custom domain once configured)

---

**Need detailed instructions?** See `VERCEL_SETTINGS.md`
