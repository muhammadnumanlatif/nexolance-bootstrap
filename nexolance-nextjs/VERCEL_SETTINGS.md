# Vercel Dashboard Settings - Nexolance Next.js

## 🎯 Project Import Settings

### Step 1: Import Git Repository

**Repository URL**: `https://github.com/muhammadnumanlatif/nexolance-bootstrap.git`  
**Branch**: `pre-nextjs-backup`

---

## ⚙️ Build & Development Settings

### Framework Preset
```
Next.js
```

### Root Directory
```
./
```
*(Leave as default - project root)*

### Build Command
```
(leave empty)
```
*Vercel auto-detects: `next build`*

### Output Directory
```
(leave empty)
```
*Vercel auto-detects: `.next`*

### Install Command
```
(leave empty)
```
*Vercel auto-detects: `npm install`*

### Development Command
```
next dev
```

---

## 🔐 Environment Variables

Add these in **Settings → Environment Variables**:

### Production Variables

| Key | Value | Environment |
|-----|-------|-------------|
| `NEXT_PUBLIC_SITE_URL` | `https://your-domain.vercel.app` | Production, Preview, Development |
| `NEXT_PUBLIC_SITE_NAME` | `Nexolance` | Production, Preview, Development |
| `NEXT_PUBLIC_SITE_DESCRIPTION` | `Premium Digital Marketing & Web Solutions in Kansas` | Production, Preview, Development |

### Optional Analytics (if needed)

| Key | Value | Environment |
|-----|-------|-------------|
| `NEXT_PUBLIC_GA_MEASUREMENT_ID` | `G-XXXXXXXXXX` | Production |
| `NEXT_PUBLIC_GTM_ID` | `GTM-XXXXXXX` | Production |

---

## 🌐 Domain Settings

### Custom Domain Configuration

1. Go to **Settings → Domains**
2. Click **Add Domain**
3. Enter your domain (e.g., `nexolance.com`)
4. Add DNS records at your domain provider:

**For Root Domain (nexolance.com)**:
```
Type: A
Name: @
Value: 76.76.21.21
```

**For www subdomain**:
```
Type: CNAME
Name: www
Value: cname.vercel-dns.com
```

5. SSL Certificate will be automatically provisioned

---

## 🚀 Deployment Settings

### Git Integration

**Settings → Git**

- ✅ **Production Branch**: `pre-nextjs-backup`
- ✅ **Automatic Deployments**: Enabled
- ✅ **Deploy Previews**: Enabled for all branches
- ✅ **Comments on Pull Requests**: Enabled

### Ignored Build Step

Leave empty (deploy on every push)

---

## 🔧 Advanced Settings

### Node.js Version
```
20.x
```
*(Recommended for Next.js 16)*

### Functions Region
```
Washington, D.C., USA (iad1)
```
*(Choose closest to your target audience - Kansas)*

### Output File Tracing
```
✅ Enabled
```

### Image Optimization
```
✅ Enabled (automatic)
```

---

## 📊 Performance Settings

### Edge Network
```
✅ Enabled (automatic)
```

### Compression
```
✅ Enabled (Brotli & Gzip)
```

### Caching
Already configured in `vercel.json`:
- Static assets: 1 year
- Images: Optimized automatically
- Fonts: 1 year

---

## 🛡️ Security Settings

### Security Headers
Already configured in `vercel.json`:
- ✅ X-Content-Type-Options: nosniff
- ✅ X-Frame-Options: DENY
- ✅ X-XSS-Protection: 1; mode=block
- ✅ Referrer-Policy: strict-origin-when-cross-origin
- ✅ Permissions-Policy: camera=(), microphone=(), geolocation=()

### HTTPS
```
✅ Force HTTPS (automatic)
```

### Password Protection (Optional)
```
❌ Disabled for production
✅ Can enable for preview deployments
```

---

## 📈 Analytics & Monitoring

### Vercel Analytics
**Settings → Analytics**
```
✅ Enable Web Analytics (Free tier available)
```

### Speed Insights
**Settings → Speed Insights**
```
✅ Enable Speed Insights (Free tier available)
```

### Log Drains (Optional)
For production monitoring, you can configure:
- Datadog
- Logtail
- Custom webhook

---

## 🔄 Deployment Protection

### Preview Deployments
**Settings → Deployment Protection**

- **Preview Deployments**: Public (or Password Protected)
- **Production Deployments**: Public
- **Vercel Authentication**: Disabled (unless needed)

---

## 📝 Project Settings Summary

### General
- **Project Name**: `nexolance-nextjs` (or your preferred name)
- **Framework**: Next.js
- **Root Directory**: `./`

### Git
- **Repository**: `muhammadnumanlatif/nexolance-bootstrap`
- **Production Branch**: `pre-nextjs-backup`

### Build & Output
- **Build Command**: `next build`
- **Output Directory**: `.next`
- **Install Command**: `npm install`

### Environment
- **Node.js Version**: 20.x
- **Package Manager**: npm

---

## ✅ Pre-Deployment Checklist

Before deploying, ensure:

- [ ] Repository is connected to Vercel
- [ ] Production branch is set to `pre-nextjs-backup`
- [ ] Environment variables are configured
- [ ] Domain DNS is configured (if using custom domain)
- [ ] Build command is `next build`
- [ ] Node.js version is 20.x
- [ ] All files are pushed to GitHub

---

## 🚀 Deploy Now

1. Click **"Deploy"** in Vercel dashboard
2. Wait for build to complete (~2-3 minutes)
3. Visit your deployment URL
4. Test all pages and functionality
5. If successful, configure custom domain

---

## 🆘 Troubleshooting

### Build Fails
- Check build logs in Vercel dashboard
- Verify all dependencies in `package.json`
- Test locally: `npm run build`

### Environment Variables Not Working
- Ensure variables start with `NEXT_PUBLIC_` for client-side
- Redeploy after adding new variables

### 404 Errors
- Check `vercel.json` redirects and rewrites
- Verify file paths are correct

### Slow Performance
- Enable Vercel Analytics to identify bottlenecks
- Check image optimization is enabled
- Review Speed Insights recommendations

---

## 📞 Support Resources

- [Vercel Documentation](https://vercel.com/docs)
- [Next.js Deployment Guide](https://nextjs.org/docs/deployment)
- [Vercel Support](https://vercel.com/support)
- [GitHub Repository](https://github.com/muhammadnumanlatif/nexolance-bootstrap)

---

**Last Updated**: 2026-01-12  
**Next.js Version**: 16.1.1  
**Node.js Version**: 20.x
