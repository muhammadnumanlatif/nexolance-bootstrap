# Nexolance - Vercel Deployment Guide

## 🚀 Quick Deploy to Vercel

[![Deploy with Vercel](https://vercel.com/button)](https://vercel.com/new/clone?repository-url=https://github.com/muhammadnumanlatif/nexolance-nextjs)

## 📋 Prerequisites

- GitHub account
- Vercel account (free tier available)
- Node.js 18+ installed locally

## 🔧 Deployment Steps

### 1. Connect Repository to Vercel

1. Go to [vercel.com](https://vercel.com) and sign in
2. Click "Add New Project"
3. Import your GitHub repository: `muhammadnumanlatif/nexolance-nextjs`
4. Select the branch: `pre-nextjs-backup` (or your main branch)

### 2. Configure Project Settings

Vercel will auto-detect Next.js. Verify these settings:

- **Framework Preset**: Next.js
- **Root Directory**: `./`
- **Build Command**: `next build` (auto-detected)
- **Output Directory**: `.next` (auto-detected)
- **Install Command**: `npm install` (auto-detected)

### 3. Environment Variables (Optional)

Add these in Vercel Dashboard → Settings → Environment Variables:

```bash
NEXT_PUBLIC_SITE_URL=https://your-domain.vercel.app
NEXT_PUBLIC_SITE_NAME=Nexolance
NEXT_PUBLIC_SITE_DESCRIPTION=Premium Digital Marketing & Web Solutions in Kansas
```

### 4. Deploy

Click **"Deploy"** and wait for the build to complete (usually 2-3 minutes).

## 🎯 Post-Deployment

### Custom Domain Setup

1. Go to Project Settings → Domains
2. Add your custom domain (e.g., `nexolance.com`)
3. Follow DNS configuration instructions
4. Vercel will automatically provision SSL certificate

### Performance Optimizations

Your project is configured with:

✅ **Image Optimization** - Automatic AVIF/WebP conversion  
✅ **React Compiler** - Faster runtime performance  
✅ **Package Optimization** - Tree-shaking for lucide-react, framer-motion  
✅ **Compression** - Gzip/Brotli enabled  
✅ **Security Headers** - XSS, CSRF, clickjacking protection  
✅ **Caching** - Optimized cache headers for static assets  

### Automatic Deployments

Every push to your GitHub repository will trigger a new deployment:

- **Production**: Pushes to `main` or `pre-nextjs-backup` branch
- **Preview**: Pull requests and other branches

## 📊 Monitoring

Access deployment analytics:

- **Analytics**: Vercel Dashboard → Analytics
- **Logs**: Vercel Dashboard → Deployments → [Select Deployment] → Logs
- **Performance**: Built-in Web Vitals tracking

## 🔄 Rollback

To rollback to a previous deployment:

1. Go to Deployments tab
2. Find the working deployment
3. Click "..." → "Promote to Production"

## 🛠️ Local Development

```bash
# Install dependencies
npm install

# Run development server
npm run dev

# Build for production (test locally)
npm run build
npm start
```

## 📝 Configuration Files

- `vercel.json` - Vercel-specific configuration
- `next.config.ts` - Next.js configuration optimized for Vercel
- `.vercelignore` - Files to exclude from deployment

## 🆘 Troubleshooting

### Build Fails

1. Check build logs in Vercel Dashboard
2. Ensure all dependencies are in `package.json`
3. Test build locally: `npm run build`

### Environment Variables Not Working

- Ensure variables start with `NEXT_PUBLIC_` for client-side access
- Redeploy after adding new environment variables

### Images Not Loading

- Verify image paths are correct
- Check `next.config.ts` image domains configuration

## 🔗 Useful Links

- [Vercel Documentation](https://vercel.com/docs)
- [Next.js Deployment](https://nextjs.org/docs/deployment)
- [GitHub Repository](https://github.com/muhammadnumanlatif/nexolance-nextjs)

## 📞 Support

For issues or questions:
- Open an issue on GitHub
- Contact Vercel support
- Check Next.js documentation

---

**Built with ❤️ using Next.js 16 and deployed on Vercel**
