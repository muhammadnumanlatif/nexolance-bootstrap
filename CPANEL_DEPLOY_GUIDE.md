# 🚀 Nexolance cPanel Node.js Deployment Guide

This guide provides the exact steps to deploy the Nexolance Agency engine to a cPanel environment using the **Node.js Selector**.

---

### **1. Prepare the Deployment Bundle**
I have already prepared the project for production. Before uploading, ensure you have run:
```bash
npm run build:cpanel
```
This ensures the `dist/` folder contains your built app, sitemaps, and robots.txt.

### **2. Upload Files to cPanel**
1. Log in to your cPanel.
2. Open **File Manager**.
3. Create a folder for your app (e.g., `/nexolance-app/`) **outside** of `public_html` for better security.
4. Upload all files from your local project directory **EXCEPT** `node_modules`.
   - ✅ Keep `dist/`, `server.js`, `package.json`, `.htaccess`, etc.
   - ❌ Ignore `node_modules/` (they will be installed on the server).

### **3. Setup Node.js App in cPanel**
1. Search for **"Setup Node.js App"** in cPanel.
2. Click **"Create Application"**.
3. Configure the following:
   - **Node.js version**: Select `20.x` or `22.x` (latest available).
   - **Application mode**: `Production`.
   - **Application root**: `/nexolance-app` (the folder you created).
   - **Application URL**: `nexolance.agency`.
   - **Application startup file**: `server.js`.
4. Click **"Create"**.

### **4. Install Dependencies**
1. Once the app is created, look for the **"Run npm install"** button in the cPanel Node.js dashboard.
2. Click it and wait for the "Success" notification.

### **5. Finalize Environment**
1. Return to the **Node.js App** settings.
2. Click **"Restart"** to ensure all production nodes are initialized.

### **6. Verify Deployment**
1. Visit `https://nexolance.agency`.
2. check `https://nexolance.agency/sitemap.xml` to ensure the SEO engine is live.
3. Your **6-Step Quote Form** and **ROI Calculator** are now running on a dedicated production Express server!

---

### **Technical Architecture Notes**
- **Entry Point**: `server.js` (Express.js)
- **Routing**: SPA Fallback enabled (All routes return `index.html`).
- **SEO**: Static sitemaps are served from the root.
- **Security**: `.htaccess` is configured for HTTPS force and security headers.

**Deployment Node Status: READY FOR UPLOAD** 🚀
