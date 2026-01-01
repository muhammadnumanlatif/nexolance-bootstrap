# 🚀 QUICK DEPLOYMENT REFERENCE

## ⚡ 3-STEP DEPLOYMENT

### **Step 1: Prepare** (8 minutes)
```bash
# 1. Create favicons from logo
# Visit: https://favicon.io/favicon-converter/
# Upload logo → Download → Copy to /public/

# 2. Generate sitemap
node scripts/generate-sitemap.js

# 3. Build production
npm run build
```

### **Step 2: Upload** (5 minutes)
- Upload `/dist/` contents to cPanel `public_html/`
- Create `.htaccess` (see below)
- Enable SSL certificate

### **Step 3: Test** (5 minutes)
- Visit https://nexolance.agency
- Test forms
- Check Google Analytics Real-Time
- Run Lighthouse audit

---

## 📋 .htaccess FILE

Create in `public_html/.htaccess`:

```apache
RewriteEngine On
RewriteCond %{HTTPS} off
RewriteRule ^(.*)$ https://%{HTTP_HOST}%{REQUEST_URI} [L,R=301]

RewriteCond %{REQUEST_FILENAME} !-f
RewriteCond %{REQUEST_FILENAME} !-d
RewriteRule ^(.*)$ /index.html [L]

<IfModule mod_headers.c>
  Header set X-Content-Type-Options "nosniff"
  Header set X-Frame-Options "SAMEORIGIN"
  Header set X-XSS-Protection "1; mode=block"
</IfModule>
```

---

## ✅ POST-DEPLOYMENT CHECKLIST

- [ ] Homepage loads: https://nexolance.agency
- [ ] Forms submit (check Formspree)
- [ ] Analytics tracking (check GA4 Real-Time)
- [ ] Mobile works
- [ ] 404 page works (test: /test-404)
- [ ] Submit sitemap to Search Console
- [ ] Lighthouse score 90+

---

## 📊 KEY METRICS TO MONITOR

- **Google Analytics**: https://analytics.google.com
- **Formspree**: https://formspree.io/forms/mzdzzvjw
- **Search Console**: https://search.google.com/search-console

---

## 🆘 QUICK TROUBLESHOOTING

**Pages show 404?** → Check .htaccess SPA routing  
**Forms not working?** → Check Formspree ID: mzdzzvjw  
**Analytics not tracking?** → Wait 24h, check GA4 ID: G-99MGFVFZ7L  
**Slow loading?** → Enable compression in cPanel  

---

## 📞 SUPPORT

- **Full Guide**: `PRODUCTION_DEPLOYMENT_GUIDE.md`
- **Checklist**: `PRODUCTION_READY_CHECKLIST.md`
- **Phone**: +1 816-367-9231

---

**Domain**: https://nexolance.agency  
**GA4**: G-99MGFVFZ7L  
**Formspree**: mzdzzvjw  
**Total Time**: ~20 minutes  

**YOU'RE READY! 🎉**
