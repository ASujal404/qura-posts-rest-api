# 🚀 Deployment Guide - Qura Posts REST API

This guide provides step-by-step instructions for deploying your Qura Posts application to various platforms.

## 📋 Table of Contents

- [Local Development](#-local-development)
- [Production Deployment](#-production-deployment)
  - [Heroku](#heroku)
  - [Vercel](#vercel)
  - [Railway](#railway)
  - [Render](#render)
  - [DigitalOcean](#digitalocean)
- [Environment Configuration](#-environment-configuration)
- [Database Migration](#-database-migration)
- [Monitoring & Logging](#-monitoring--logging)
- [Troubleshooting](#-troubleshooting)

## 🛠 Local Development

### Prerequisites
```bash
# Check Node.js version (requires v14+)
node --version

# Check npm version
npm --version
```

### Setup Steps
```bash
# 1. Navigate to project directory
cd c:\Users\Sujal\Documents\web\REST

# 2. Install dependencies
npm install

# 3. Start development server
npm run dev
# or
node index.js

# 4. Access application
# http://localhost:1000/posts
```

## 🌐 Production Deployment

### Heroku

#### Prerequisites
- Heroku CLI installed
- Git repository initialized
- Heroku account

#### Step-by-Step Deployment

1. **Install Heroku CLI**
   ```bash
   # Windows (using chocolatey)
   choco install heroku-cli
   
   # Or download from: https://devcenter.heroku.com/articles/heroku-cli
   ```

2. **Login to Heroku**
   ```bash
   heroku login
   ```

3. **Prepare for Deployment**
   ```bash
   # Initialize git (if not already done)
   git init
   git add .
   git commit -m "Initial commit"
   ```

4. **Create Heroku App**
   ```bash
   heroku create your-qura-posts-app
   ```

5. **Configure Environment**
   ```bash
   # Set Node.js version (optional)
   echo 'node 18.x' > .nvmrc
   ```

6. **Update package.json for Heroku**
   ```json
   {
     "scripts": {
       "start": "node index.js",
       "dev": "node index.js"
     },
     "engines": {
       "node": "18.x",
       "npm": "9.x"
     }
   }
   ```

7. **Deploy to Heroku**
   ```bash
   git push heroku main
   ```

8. **Open Application**
   ```bash
   heroku open
   ```

#### Heroku Configuration
```bash
# Set environment variables
heroku config:set NODE_ENV=production
heroku config:set PORT=80

# View logs
heroku logs --tail
```

---

### Vercel

#### Prerequisites
- Vercel CLI installed
- Vercel account

#### Deployment Steps

1. **Install Vercel CLI**
   ```bash
   npm i -g vercel
   ```

2. **Login to Vercel**
   ```bash
   vercel login
   ```

3. **Create vercel.json**
   ```json
   {
     "version": 2,
     "builds": [
       {
         "src": "index.js",
         "use": "@vercel/node"
       }
     ],
     "routes": [
       {
         "src": "/(.*)",
         "dest": "/index.js"
       }
     ]
   }
   ```

4. **Deploy**
   ```bash
   vercel --prod
   ```

---

### Railway

#### Prerequisites
- Railway account
- Railway CLI (optional)

#### Deployment Steps

1. **Via Railway Dashboard**
   - Visit [railway.app](https://railway.app)
   - Connect your GitHub repository
   - Select the repository
   - Deploy automatically

2. **Via Railway CLI**
   ```bash
   # Install Railway CLI
   npm install -g @railway/cli
   
   # Login
   railway login
   
   # Deploy
   railway deploy
   ```

3. **Configure Railway**
   ```bash
   # Set environment variables
   railway variables set NODE_ENV=production
   railway variables set PORT=8080
   ```

---

### Render

#### Deployment Steps

1. **Via Render Dashboard**
   - Visit [render.com](https://render.com)
   - Connect GitHub repository
   - Choose "Web Service"
   - Configure:
     - **Build Command**: `npm install`
     - **Start Command**: `npm start`
     - **Environment**: Node

2. **Configure Environment Variables**
   ```
   NODE_ENV=production
   PORT=10000
   ```

---

### DigitalOcean App Platform

#### Deployment Steps

1. **Create App**
   - Visit DigitalOcean Dashboard
   - Create new App
   - Connect GitHub repository

2. **Configure App**
   ```yaml
   # .do/app.yaml
   name: qura-posts-api
   services:
   - name: web
     source_dir: /
     github:
       repo: your-username/qura-posts-repo
       branch: main
     run_command: npm start
     environment_slug: node-js
     instance_count: 1
     instance_size_slug: basic-xxs
     http_port: 8080
     env:
     - key: NODE_ENV
       value: production
   ```

## ⚙️ Environment Configuration

### Environment Variables
```bash
# Required for production
NODE_ENV=production
PORT=8080

# Optional
DATABASE_URL=your_database_connection_string
SESSION_SECRET=your_session_secret
API_KEY=your_api_key
```

### Production Optimizations

#### Update index.js for Production
```javascript
const express = require('express');
const app = express();
const port = process.env.PORT || 1000;  // Use environment port
const path = require('path');
const { v4: uuidv4 } = require('uuid');
const methodOverride = require('method-override');

// Trust proxy in production
if (process.env.NODE_ENV === 'production') {
    app.set('trust proxy', 1);
}

// ... rest of your code
```

#### Add Process Management
```javascript
// Graceful shutdown
process.on('SIGTERM', () => {
    console.log('SIGTERM received. Shutting down gracefully...');
    server.close(() => {
        console.log('Process terminated');
    });
});
```

## 🗄 Database Migration

### From In-Memory to MongoDB

1. **Install MongoDB Driver**
   ```bash
   npm install mongodb mongoose
   ```

2. **Update Data Model**
   ```javascript
   const mongoose = require('mongoose');
   
   const postSchema = new mongoose.Schema({
     id: { type: String, default: uuidv4 },
     username: { type: String, required: true },
     content: { type: String, required: true },
     createdAt: { type: Date, default: Date.now }
   });
   
   const Post = mongoose.model('Post', postSchema);
   ```

3. **Update Routes**
   ```javascript
   // GET /posts
   app.get("/posts", async (req, res) => {
       const posts = await Post.find();
       res.render("index.ejs", { posts });
   });
   
   // POST /posts
   app.post("/posts", async (req, res) => {
       const { username, content } = req.body;
       const post = new Post({ username, content });
       await post.save();
       res.redirect("/posts");
   });
   ```

### Database Providers
- **MongoDB Atlas**: Free tier available
- **PostgreSQL**: Heroku Postgres, ElephantSQL
- **MySQL**: PlanetScale, Railway MySQL

## 📊 Monitoring & Logging

### Application Monitoring
```javascript
// Add request logging
app.use((req, res, next) => {
    console.log(`${new Date().toISOString()} - ${req.method} ${req.path}`);
    next();
});

// Error handling middleware
app.use((err, req, res, next) => {
    console.error('Error:', err);
    res.status(500).send('Something broke!');
});
```

### Health Check Endpoint
```javascript
app.get('/health', (req, res) => {
    res.status(200).json({
        status: 'OK',
        timestamp: new Date().toISOString(),
        uptime: process.uptime()
    });
});
```

### Logging Solutions
- **Winston**: Structured logging
- **Morgan**: HTTP request logging
- **Sentry**: Error tracking
- **LogRocket**: Frontend monitoring

## 🐛 Troubleshooting

### Common Issues

#### Port Already in Use
```bash
# Find process using port
netstat -ano | findstr :1000

# Kill process (Windows)
taskkill /PID <PID_NUMBER> /F

# Kill process (Mac/Linux)
kill -9 <PID_NUMBER>
```

#### Memory Issues
```javascript
// Increase Node.js memory limit
node --max-old-space-size=4096 index.js
```

#### Module Not Found
```bash
# Clear npm cache
npm cache clean --force

# Delete node_modules and reinstall
rm -rf node_modules package-lock.json
npm install
```

### Performance Optimization

#### Enable Compression
```javascript
const compression = require('compression');
app.use(compression());
```

#### Add Caching Headers
```javascript
app.use('/public', express.static('public', {
    maxAge: '1d',
    etag: false
}));
```

### Security Hardening

#### Add Security Headers
```javascript
const helmet = require('helmet');
app.use(helmet());
```

#### Rate Limiting
```javascript
const rateLimit = require('express-rate-limit');
const limiter = rateLimit({
    windowMs: 15 * 60 * 1000, // 15 minutes
    max: 100 // limit each IP to 100 requests per windowMs
});
app.use(limiter);
```

## 📝 Deployment Checklist

### Pre-Deployment
- [ ] All dependencies installed
- [ ] Environment variables configured
- [ ] Database connection tested
- [ ] Error handling implemented
- [ ] Security headers added
- [ ] Performance optimizations applied

### Post-Deployment
- [ ] Application accessible via URL
- [ ] All routes working correctly
- [ ] Database operations functioning
- [ ] Error pages displaying properly
- [ ] Monitoring and logging active
- [ ] SSL certificate configured
- [ ] Custom domain configured (if applicable)

### Continuous Deployment
- [ ] GitHub Actions / CI pipeline setup
- [ ] Automated testing configured
- [ ] Deployment notifications setup
- [ ] Rollback strategy defined

---

## 🔧 Custom Domain Setup

### Heroku Custom Domain
```bash
heroku domains:add www.yourapp.com
heroku domains:add yourapp.com
```

### SSL Certificate
Most platforms (Heroku, Vercel, Railway) provide automatic SSL certificates.

## 📞 Support

If you encounter issues during deployment:

1. Check platform-specific documentation
2. Review application logs
3. Verify environment variables
4. Test locally first
5. Contact platform support if needed

---

*Deployment Guide for Qura Posts REST API - Updated October 2025*