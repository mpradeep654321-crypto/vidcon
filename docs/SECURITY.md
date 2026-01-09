# Security Best Practices

## Authentication & Authorization

### JWT Implementation
```javascript
// Token structure
{
  "userId": "123",
  "email": "user@example.com",
  "iat": 1234567890,
  "exp": 1234654290
}
```

### Password Security
- Minimum 8 characters
- Hashing: bcryptjs with salt rounds 10
- Never log or display passwords
- Password reset via email verification

## Data Encryption

### At-Rest Encryption
```javascript
import crypto from 'crypto';

const ALGORITHM = 'aes-256-cbc';
const key = crypto.randomBytes(32);
const iv = crypto.randomBytes(16);

const cipher = crypto.createCipheriv(ALGORITHM, key, iv);
let encrypted = cipher.update(data, 'utf8', 'hex');
encrypted += cipher.final('hex');
```

### In-Transit Encryption
- HTTPS only (TLS 1.2+)
- WebRTC media encrypted with DTLS-SRTP
- Socket.io over secure WebSocket (WSS)

## API Security

### CORS Configuration
```javascript
cors({
  origin: process.env.FRONTEND_URL,
  credentials: true,
  methods: ['GET', 'POST', 'PUT', 'DELETE'],
  allowedHeaders: ['Content-Type', 'Authorization']
})
```

### Rate Limiting
```javascript
import rateLimit from 'express-rate-limit';

const limiter = rateLimit({
  windowMs: 15 * 60 * 1000, // 15 minutes
  max: 100 // limit each IP to 100 requests per windowMs
});

app.use('/api/', limiter);
```

### Input Validation
```javascript
// Validate and sanitize all inputs
const validateEmail = (email) => {
  const re = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  return re.test(email);
};
```

## Environmental Security

### Secret Management
```env
# .env (NEVER commit to git)
JWT_SECRET=<generate-with-crypto.randomBytes(32)>
ENCRYPTION_KEY=<generate-with-crypto.randomBytes(32)>
MONGODB_URI=mongodb+srv://user:pass@cluster.mongodb.net/vidcon
```

### .gitignore
```
.env
.env.local
*.log
node_modules/
dist/
```

## WebRTC Security

### Permissions
- Always request explicit user permission for camera/mic
- Display permission status to user
- Handle permission denial gracefully

### Media Stream Protection
```javascript
// DTLS-SRTP automatically enabled
const config = {
  iceServers: [...],
  rtcpMuxPolicy: 'require'
};
```

### Certificate Pinning
- Verify SSL certificates in production
- Use Certificate Transparency logs

## Database Security

### Mongoose Validation
```javascript
const userSchema = new Schema({
  email: {
    type: String,
    required: true,
    trim: true,
    lowercase: true,
    unique: true
  },
  password: {
    type: String,
    required: true,
    minlength: 8
  }
});
```

### SQL Injection Prevention
- Use parameterized queries (Mongoose does this)
- Never concatenate user input into queries

## Socket.io Security

### Authentication
```javascript
io.use((socket, next) => {
  const token = socket.handshake.auth.token;
  try {
    const decoded = jwt.verify(token, process.env.JWT_SECRET);
    socket.userId = decoded.userId;
    next();
  } catch (error) {
    next(new Error('Authentication error'));
  }
});
```

### Room Access Control
```javascript
socket.on('join-room', (data) => {
  // Verify user can access this room
  const room = await Room.findById(data.roomId);
  if (!room || (room.isPrivate && !room.participants.includes(userId))) {
    socket.emit('error', 'Access denied');
    return;
  }
});
```

## HTTPS & TLS

### Self-signed Certificate (Development)
```bash
openssl req -x509 -newkey rsa:4096 -keyout key.pem -out cert.pem -days 365
```

### Production Setup
- Use Let's Encrypt (free, automated)
- Enable HSTS header
- Use TLS 1.2 or higher

## Monitoring & Logging

### Secure Logging
```javascript
// Log important security events
const logSecurityEvent = (event, userId, details) => {
  console.log({
    timestamp: new Date(),
    event,
    userId,
    details,
    ip: req.ip
  });
};
```

### Avoid Logging
- Passwords
- Tokens
- Personal information (PII)
- Encryption keys

## Incident Response

### What to do if compromised:
1. Invalidate all active tokens
2. Force password reset
3. Audit access logs
4. Rotate encryption keys
5. Notify users
6. Update security policies

## Compliance

### GDPR Compliance
- [ ] User consent for data collection
- [ ] Right to be forgotten
- [ ] Data portability
- [ ] Privacy policy

### CCPA Compliance
- [ ] Opt-out mechanism
- [ ] Data usage disclosure
- [ ] Consumer rights protection

---

**Remember**: Security is an ongoing process. Keep dependencies updated!

```bash
# Check for vulnerabilities
npm audit

# Update packages
npm audit fix
npm update
```

---

Reference: [OWASP Security Guidelines](https://owasp.org/www-project-web-security-testing-guide/)
