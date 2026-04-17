# Deploy Xcode Plus to Netlify

## ✅ Your site is ready to deploy!

I've set up everything needed. Follow these simple steps:

---

## 🚀 Method 1: Deploy via Netlify Drop (Fastest - 2 minutes)

### Step 1: Download your built site
The `dist` folder contains your production-ready website.

### Step 2: Deploy to Netlify
1. Go to https://app.netlify.com/drop
2. Drag the entire `dist` folder onto the page
3. Your site goes live instantly! You'll get a URL like: `random-name-123.netlify.app`

### Step 3: Connect your domain (xcod.tech)

**In Netlify:**
1. Click on your deployed site
2. Go to "Domain settings"
3. Click "Add custom domain"
4. Enter: `xcod.tech`
5. Netlify will give you DNS settings

**In GoDaddy:**
1. Log in to GoDaddy
2. Go to your domain `xcod.tech`
3. Click "DNS" or "Manage DNS"
4. Add these records:

```
Type: A Record
Name: @
Value: 75.2.60.5
TTL: 600

Type: CNAME
Name: www
Value: [your-site-name].netlify.app
TTL: 600
```

5. Save changes
6. Wait 5-30 minutes for DNS to propagate

✅ **Done!** Visit https://xcod.tech

---

## 🔧 Method 2: Deploy via GitHub (Best for updates)

### Step 1: Push to GitHub
```bash
git init
git add .
git commit -m "Initial commit - Xcode Plus"
git branch -M main
git remote add origin https://github.com/YOUR_USERNAME/xcode-plus.git
git push -u origin main
```

### Step 2: Connect to Netlify
1. Go to https://app.netlify.com
2. Click "Add new site" → "Import an existing project"
3. Choose GitHub
4. Select your repository
5. Build settings (auto-detected):
   - Build command: `pnpm install && pnpm run build`
   - Publish directory: `dist`
6. Click "Deploy site"

### Step 3: Connect domain (same as Method 1 Step 3)

---

## 🎯 After Deployment

Your site will be live at both:
- https://xcod.tech
- https://www.xcod.tech

**Features that work:**
✅ Contract proposals
✅ Developer signups  
✅ Profile viewing
✅ Contact forms
✅ All animations

**What's stored locally (for now):**
- User data in browser localStorage
- Will be replaced with Supabase database next!

---

## 🐛 Troubleshooting

**"Site not loading"**
- Wait 30 minutes for DNS propagation
- Clear browser cache
- Check DNS settings in GoDaddy

**"Build failed"**
- Make sure you uploaded the `dist` folder, not the root folder
- Or use GitHub method with auto-build

**Need help?**
Just ask! I'm here to help you get live! 🚀
