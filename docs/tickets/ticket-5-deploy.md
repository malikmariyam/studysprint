# Ticket 5: Deploy to Vercel

## Summary
Deploy the application to Vercel with Supabase as the production database. Can be done after Ticket 1 - deploy early, deploy often.

## Dependencies
- Ticket 1 (App skeleton and decks) - minimum requirement
- Other tickets can be deployed incrementally

## Acceptance Criteria

### Vercel Setup
- [ ] Project imported from GitHub to Vercel
- [ ] Framework preset: Next.js (auto-detected)
- [ ] Build succeeds without errors

### Environment Variables
- [ ] `SUPABASE_URL` configured in Vercel
- [ ] `SUPABASE_SECRET_KEY` configured in Vercel
- [ ] Variables NOT visible in client-side code
- [ ] Variables NOT committed to git

### Production Verification
- [ ] Live URL accessible (e.g., studysprint-xxx.vercel.app)
- [ ] Can create a deck on production
- [ ] Can add cards on production
- [ ] Can study cards on production
- [ ] Data persists in Supabase

### Continuous Deployment
- [ ] Pushing to main auto-deploys
- [ ] Branch pushes create preview URLs

## Pre-Deploy Checklist

### Local Verification
```bash
npm run lint     # No errors
npm run build    # Builds successfully
npm test         # All tests pass
```

### Security Check
- [ ] `.env.local` is in `.gitignore`
- [ ] No secrets in any committed file
- [ ] `SUPABASE_SECRET_KEY` only used in server code
- [ ] Row Level Security enabled on all tables

## Deployment Steps

1. **Push code to GitHub**
   ```bash
   git push origin main
   ```

2. **Import to Vercel**
   - Go to vercel.com
   - Click "Add New" → "Project"
   - Select the studysprint repository
   - Framework: Next.js (auto-detected)

3. **Add Environment Variables**
   Before clicking Deploy, add:
   - `SUPABASE_URL` = your project URL
   - `SUPABASE_SECRET_KEY` = your secret key

4. **Deploy**
   - Click "Deploy"
   - Wait 1-2 minutes
   - Test the live URL

## Troubleshooting

| Issue | Cause | Fix |
|-------|-------|-----|
| Build failed | Code error | Run `npm run build` locally |
| Saving fails | Missing env vars | Check Vercel env variables |
| 500 errors | Secret key wrong | Verify key in Supabase dashboard |
| Blank page | Client-side error | Check browser console |

## Notes
- After first deploy, every `git push` to main auto-deploys
- Supabase free tier may pause after inactivity - restore from dashboard
- Preview URLs created for each branch push
