# Production Deployment Checklist for Vercel

## Environment Variables Setup

### Required Environment Variables

1. **ADMIN_TOKEN** (Required for production)
   - Go to [Vercel Dashboard](https://vercel.com/dashboard)
   - Select your AYSPECTRUM project
   - Navigate to Settings → Environment Variables
   - Add: `ADMIN_TOKEN` = `your-secure-token-here`
   - Select "Production" environment

### Optional Environment Variables

2. **NODE_ENV** (Usually auto-set by Vercel)
   - Should be `production` in production
   - Vercel sets this automatically

## Verification Steps

### After Setting Environment Variables:

1. **Redeploy your application** (required for env vars to take effect)
   ```bash
   git push origin main
   # or trigger a redeploy in Vercel dashboard
   ```

2. **Test the admin status endpoint** (after deployment):
   ```
   https://your-domain.vercel.app/api/admin-status
   ```
   Should return:
   ```json
   {
     "hasAdminToken": true,
     "tokenLength": 32,
     "environment": "production",
     "deployment": "Vercel"
   }
   ```

3. **Test the admin token endpoint**:
   ```
   https://your-domain.vercel.app/api/admin-token
   ```
   Should return:
   ```json
   {
     "set": true
   }
   ```

4. **Test the edit page**:
   - Visit: `https://your-domain.vercel.app/instafolio/edit`
   - Should show "Server: SET" in the token settings
   - Enter your token and try to save changes

## Security Best Practices

1. **Use a strong token**: At least 32 characters, random
2. **Keep token secure**: Don't commit to git, don't share publicly
3. **Rotate tokens**: Change periodically for security
4. **Use HTTPS**: Ensure your Vercel domain uses HTTPS (automatic)

## Troubleshooting

### Common Issues:

1. **"Server: NOT SET" in production**
   - Environment variable not set in Vercel
   - Need to redeploy after setting env vars

2. **"Unauthorized" errors when saving**
   - Wrong token entered
   - Token not matching server-side value
   - Check browser dev tools for specific error

3. **Changes not reflecting**
   - Cache issues (should be fixed with recent updates)
   - Try hard refresh (Ctrl+F5)

## Local Development

For local development with production-like auth:

1. Create `.env.local`:
   ```
   ADMIN_TOKEN=your-local-development-token
   ```

2. Restart development server:
   ```bash
   pnpm dev
   ```

## Contact

If you encounter issues, check:
- Vercel deployment logs
- Browser developer tools console
- Network tab for API call errors