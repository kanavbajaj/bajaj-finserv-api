# Deployment Guide

This guide will help you deploy your Bajaj Finserv API to various hosting platforms.

## Prerequisites

1. **GitHub Account**: You need a GitHub account to host your code
2. **Node.js**: Make sure you have Node.js installed locally
3. **Git**: Install Git on your local machine

## Step 1: Push to GitHub

1. **Initialize Git Repository**:
   ```bash
   git init
   git add .
   git commit -m "Initial commit: Bajaj Finserv API"
   ```

2. **Create GitHub Repository**:
   - Go to [GitHub](https://github.com)
   - Click "New repository"
   - Name it `bajaj-finserv-api`
   - Make it public
   - Don't initialize with README (we already have one)

3. **Push to GitHub**:
   ```bash
   git remote add origin https://github.com/YOUR_USERNAME/bajaj-finserv-api.git
   git branch -M main
   git push -u origin main
   ```

## Step 2: Deploy to Vercel (Recommended)

### Option A: Using Vercel CLI

1. **Install Vercel CLI**:
   ```bash
   npm i -g vercel
   ```

2. **Login to Vercel**:
   ```bash
   vercel login
   ```

3. **Deploy**:
   ```bash
   vercel
   ```

4. **Follow the prompts**:
   - Set up and deploy: `Y`
   - Which scope: Select your account
   - Link to existing project: `N`
   - Project name: `bajaj-finserv-api`
   - Directory: `./` (current directory)
   - Override settings: `N`

5. **Your API will be available at**: `https://your-project-name.vercel.app/bfhl`

### Option B: Using Vercel Dashboard

1. Go to [Vercel Dashboard](https://vercel.com/dashboard)
2. Click "New Project"
3. Import your GitHub repository
4. Deploy automatically

## Step 3: Deploy to Railway

1. Go to [Railway](https://railway.app/)
2. Sign in with GitHub
3. Click "New Project"
4. Select "Deploy from GitHub repo"
5. Choose your repository
6. Railway will automatically detect it's a Node.js app
7. Deploy

## Step 4: Deploy to Render

1. Go to [Render](https://render.com/)
2. Sign in with GitHub
3. Click "New +" → "Web Service"
4. Connect your GitHub repository
5. Configure:
   - Name: `bajaj-finserv-api`
   - Build Command: `npm install`
   - Start Command: `npm start`
6. Deploy

## Step 5: Test Your Deployed API

Once deployed, test your API with the endpoint:

```
POST https://your-domain.com/bfhl
```

Test with the example data:
```json
{
  "data": ["a", "1", "334", "4", "R", "$"]
}
```

## Step 6: Submit Your API Endpoint

1. Go to the form: https://forms.office.com/r/ZeVpUYp3zV
2. Submit your deployed API endpoint (e.g., `https://your-project.vercel.app/bfhl`)

## Important Notes

- **Customize Personal Info**: Before deploying, update `server.js` with your:
  - Full name (for user_id generation)
  - Email address
  - Roll number

- **Environment Variables**: If you need to set environment variables, you can do so in your hosting platform's dashboard.

- **Monitoring**: Most platforms provide monitoring and logs to help debug any issues.

## Troubleshooting

### Common Issues:

1. **Port Issues**: The API uses `process.env.PORT` so it should work on any platform
2. **Dependencies**: Make sure all dependencies are in `package.json`
3. **Build Errors**: Check the build logs in your hosting platform

### If API Doesn't Work:

1. Check the deployment logs
2. Verify the endpoint URL is correct
3. Test locally first with `npm start`
4. Check if the server is running on the deployed platform

## Support

If you encounter issues:
1. Check the hosting platform's documentation
2. Review the error logs
3. Test locally to ensure the code works
4. Verify all files are committed to GitHub

---

**Good luck with your submission!** 🚀
