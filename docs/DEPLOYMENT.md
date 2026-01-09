# Deployment Guide

## Pre-Deployment Checklist

- [ ] All tests passing
- [ ] No console errors in production build
- [ ] Environment variables configured
- [ ] SSL/TLS certificate ready
- [ ] Database backups configured
- [ ] Monitoring and logging setup
- [ ] Rate limiting enabled
- [ ] CORS properly configured
- [ ] Security headers added
- [ ] Load testing completed

## Frontend Deployment

### Option 1: Vercel (Recommended for React)

```bash
# Install Vercel CLI
npm i -g vercel

# Deploy
vercel
```

**vercel.json**:
```json
{
  "buildCommand": "npm run build",
  "outputDirectory": "dist"
}
```

### Option 2: Netlify

```bash
# Install Netlify CLI
npm i -g netlify-cli

# Deploy
netlify deploy --prod --dir=dist
```

### Option 3: AWS S3 + CloudFront

```bash
# Build
npm run build

# Upload to S3
aws s3 sync dist/ s3://your-bucket-name

# Invalidate CloudFront cache
aws cloudfront create-invalidation --distribution-id YOUR_DIST_ID --paths "/*"
```

## Backend Deployment

### Option 1: Railway

```bash
# Install Railway CLI
npm i -g @railway/cli

# Login and deploy
railway login
railway init
railway up
```

### Option 2: Heroku

```bash
# Install Heroku CLI
npm i -g heroku

# Login
heroku login

# Create app
heroku create your-app-name

# Set environment variables
heroku config:set JWT_SECRET=your_secret
heroku config:set MONGODB_URI=your_mongo_uri

# Deploy
git push heroku main

# View logs
heroku logs --tail
```

### Option 3: DigitalOcean App Platform

1. Connect GitHub repository
2. Specify build command: `npm install`
3. Specify run command: `npm start`
4. Set environment variables in dashboard
5. Deploy

### Option 4: Docker + AWS EC2

**Dockerfile**:
```dockerfile
FROM node:18-alpine

WORKDIR /app

COPY package*.json ./
RUN npm ci --only=production

COPY . .

EXPOSE 5000

CMD ["npm", "start"]
```

**Build & Deploy**:
```bash
# Build image
docker build -t vidcon-backend .

# Push to ECR or Docker Hub
docker tag vidcon-backend:latest your-registry/vidcon-backend:latest
docker push your-registry/vidcon-backend:latest

# Run on EC2
docker run -d -p 5000:5000 --env-file .env your-registry/vidcon-backend:latest
```

## Database Deployment

### MongoDB Atlas (Cloud)

1. Create account at mongodb.com
2. Create cluster
3. Configure IP whitelist
4. Get connection string
5. Set MONGODB_URI in environment

```
mongodb+srv://username:password@cluster.mongodb.net/vidcon?retryWrites=true&w=majority
```

### Self-Hosted MongoDB

```bash
# Install MongoDB on Ubuntu
sudo apt-get install mongodb

# Start service
sudo systemctl start mongod

# Backup
mongodump --out backup_dir

# Restore
mongorestore --drop backup_dir
```

## SSL/TLS Configuration

### Let's Encrypt (Free)

```bash
# Install Certbot
sudo apt-get install certbot

# Get certificate
sudo certbot certonly --standalone -d yourdomain.com

# Renew automatically
sudo certbot renew --quiet
```

### Express with HTTPS

```javascript
import https from 'https';
import fs from 'fs';

const credentials = {
  key: fs.readFileSync('/path/to/key.pem'),
  cert: fs.readFileSync('/path/to/cert.pem')
};

https.createServer(credentials, app).listen(443);
```

## Environment Configuration

### Production .env

```env
NODE_ENV=production
PORT=5000
JWT_SECRET=<generate_with_crypto.randomBytes(32)>
ENCRYPTION_KEY=<generate_with_crypto.randomBytes(32)>
MONGODB_URI=mongodb+srv://user:pass@cluster.mongodb.net/vidcon
FRONTEND_URL=https://yourdomain.com
BACKEND_URL=https://api.yourdomain.com

# TURN Server (optional)
TURN_SERVER_URL=turn:turnserver.example.com
TURN_SERVER_USERNAME=user
TURN_SERVER_PASSWORD=pass
```

## Security Headers

```javascript
import helmet from 'helmet';

app.use(helmet());
app.use(helmet.contentSecurityPolicy({
  directives: {
    defaultSrc: ["'self'"],
    styleSrc: ["'self'", "'unsafe-inline'"],
    scriptSrc: ["'self'", "cdn.example.com"],
    connectSrc: ["'self'", "wss://api.yourdomain.com"]
  }
}));
```

## Monitoring & Logging

### Option 1: Sentry (Error Tracking)

```javascript
import * as Sentry from "@sentry/node";

Sentry.init({
  dsn: process.env.SENTRY_DSN,
  environment: process.env.NODE_ENV
});

app.use(Sentry.Handlers.errorHandler());
```

### Option 2: Winston (Logging)

```javascript
import winston from 'winston';

const logger = winston.createLogger({
  level: 'info',
  format: winston.format.json(),
  transports: [
    new winston.transports.File({ filename: 'error.log', level: 'error' }),
    new winston.transports.File({ filename: 'combined.log' })
  ]
});

logger.info('Application started');
```

## Performance Optimization

### Frontend
- Enable gzip compression
- Minify CSS/JS
- Lazy load components
- Use CDN for static assets
- Implement caching headers

### Backend
```javascript
import compression from 'compression';

app.use(compression()); // Gzip compression
```

## Database Optimization

```javascript
// Create indexes for frequently queried fields
userSchema.index({ email: 1 });
roomSchema.index({ createdBy: 1 });
roomSchema.index({ participants: 1 });
```

## Load Balancing

### Nginx Configuration

```nginx
upstream backend {
  server localhost:5000;
  server localhost:5001;
  server localhost:5002;
}

server {
  listen 80;
  server_name api.yourdomain.com;

  location / {
    proxy_pass http://backend;
    proxy_http_version 1.1;
    proxy_set_header Upgrade $http_upgrade;
    proxy_set_header Connection "upgrade";
  }
}
```

## Scaling Strategy

### Horizontal Scaling
1. Run multiple backend instances
2. Use load balancer (Nginx, HAProxy)
3. Use Redis for session management
4. Configure MongoDB replica sets

### Vertical Scaling
1. Increase server resources (CPU, RAM)
2. Optimize code and queries
3. Enable caching strategies

## Backup & Recovery

```bash
# Automated daily MongoDB backup
0 2 * * * mongodump --out /backups/$(date +\%Y\%m\%d)

# Upload to S3
aws s3 sync /backups s3://backup-bucket/
```

## Monitoring Checklist

- [ ] CPU usage < 80%
- [ ] Memory usage < 85%
- [ ] Disk space > 10%
- [ ] Response time < 200ms
- [ ] Error rate < 0.5%
- [ ] Uptime > 99.9%

---

**Production Readiness**: When deployed, regularly:
- Monitor logs
- Check performance metrics
- Update dependencies monthly
- Conduct security audits
- Test disaster recovery

---

Reference: [12 Factor App](https://12factor.net/)
