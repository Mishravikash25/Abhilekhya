import express from 'express';
import jwt from 'jsonwebtoken';
import bcrypt from 'bcrypt';
import cors from 'cors';
import multer from 'multer';
import { prisma } from './db';
import helmet from 'helmet';
import rateLimit from 'express-rate-limit';

import { config } from './config';
import { authMiddleware } from './middleware/auth';
import { validate } from './middleware/validate';
import { RegisterSchema, LoginSchema, ProductCreationSchema } from './validation/schema';
import { uploadToCloud } from './utils/s3';
import { checkoutRouter, paymentWebhookRouter } from './routes/payment';

const app = express();

// 1. Security & Webhooks (BEFORE json parser)
app.use(helmet());
app.use(helmet.crossOriginResourcePolicy({ policy: "cross-origin" }));

app.use(cors({ origin: config.FRONTEND_URL }));

// Stripe Webhook MUST be raw parsed to verify securely against webhook metadata signatures
app.use('/api', express.raw({ type: 'application/json' }), paymentWebhookRouter);

// 2. Global rate limiters & JSON Body Parsing
app.use(express.json());

const globalLimiter = rateLimit({
  windowMs: 15 * 60 * 1000, // 15 minutes
  max: 200, // Limit each IP to 200 requests per `window`
  message: { message: 'Too many requests from this IP, please try again after 15 minutes' }
});
app.use('/api/', globalLimiter);

const authLimiter = rateLimit({
  windowMs: 15 * 60 * 1000, 
  max: 20, 
  message: { message: 'Too many login attempts, please try again later' }
});

// Multer Storage to Memory for scalable ephemeral S3 Uploads
const upload = multer({ storage: multer.memoryStorage() });

/* ================= AUTHENTICATION ================= */

app.post('/api/auth/register', [authLimiter, validate(RegisterSchema)], async (req: any, res: any, next: any) => {
  try {
    const { name, email, password, role } = req.body;
    
    const existing = await prisma.user.findUnique({ where: { email } });
    if (existing) return res.status(400).json({ message: 'User already exists' });
    
    const validRole = ['STUDENT', 'SELLER', 'ADMIN'].includes(role) ? role : 'STUDENT';
    const passwordHash = await bcrypt.hash(password, 10);
    
    const user = await prisma.user.create({
      data: { name, email, password: passwordHash, role: validRole }
    });
    
    const token = jwt.sign({ id: user.id, role: user.role }, config.JWT_SECRET, { expiresIn: '1d' });
    res.status(201).json({ token, user: { id: user.id, name: user.name, email: user.email, role: user.role } });
  } catch (err: any) {
    next(err);
  }
});

app.post('/api/auth/login', [authLimiter, validate(LoginSchema)], async (req: any, res: any, next: any) => {
  try {
    const { email, password } = req.body;
    const user = await prisma.user.findUnique({ where: { email } });
    
    if (!user || !(await bcrypt.compare(password, user.password))) {
      return res.status(401).json({ message: 'Invalid credentials' });
    }
    
    const token = jwt.sign({ id: user.id, role: user.role }, config.JWT_SECRET, { expiresIn: '1d' });
    res.json({ token, user: { id: user.id, name: user.name, email: user.email, role: user.role } });
  } catch (err: any) {
    next(err);
  }
});

/* ================= USER ROUTES ================= */

app.get('/api/auth/me', authMiddleware, async (req: any, res: any, next: any) => {
  try {
    const user = await prisma.user.findUnique({ where: { id: req.userId } });
    if (!user) return res.status(404).json({ message: 'User not found' });
    res.json({ user: { id: user.id, name: user.name, email: user.email, role: user.role } });
  } catch (err: any) {
    next(err);
  }
});

app.get('/api/users/profile', authMiddleware, async (req: any, res: any, next: any) => {
  try {
    const user = await prisma.user.findUnique({ 
      where: { id: req.userId },
      include: {
        orders: { include: { product: true } },
        products: true
      }
    });
    
    if (!user) return res.status(404).json({ message: 'User not found' });
    
    const profileData: any = {
      id: user.id,
      name: user.name,
      email: user.email,
      role: user.role,
    };

    if (user.role === 'STUDENT') {
      profileData.purchases = user.orders.map(o => ({
        id: o.id,
        title: o.product.title,
        amount: o.amount,
        date: o.createdAt
      }));
    } else if (user.role === 'SELLER') {
      profileData.uploads = user.products.map(p => ({
        id: p.id,
        title: p.title,
        downloads: p.orders ? p.orders.length : 0,
        earnings: p.price * (p.orders ? p.orders.length : 0)
      }));
      profileData.totalEarnings = profileData.uploads.reduce((sum: number, u: any) => sum + u.earnings, 0);
    }

    res.json({ profile: profileData });
  } catch (err: any) {
    next(err);
  }
});

/* ================= RESOURCE ENDPOINTS ================= */

app.get('/api/products', async (req: any, res: any, next: any) => {
  try {
    const page = parseInt(req.query.page as string) || 1;
    const limit = parseInt(req.query.limit as string) || 12;
    const skip = (page - 1) * limit;

    const [products, total] = await Promise.all([
      prisma.product.findMany({
        skip,
        take: limit,
        include: { seller: { select: { name: true } } },
        orderBy: { createdAt: 'desc' }
      }),
      prisma.product.count()
    ]);
    
    const formatted = products.map((p: any) => ({
      ...p,
      author: p.seller.name
    }));
    
    res.json({
      data: formatted,
      meta: {
        total,
        page,
        limit,
        totalPages: Math.ceil(total / limit)
      }
    });
  } catch (err: any) {
    next(err);
  }
});

// Create product ensures File checks alongside metadata checks
app.post('/api/products', [authMiddleware, upload.single('document'), validate(ProductCreationSchema)], async (req: any, res: any, next: any) => {
  try {
    if (req.userRole !== 'SELLER') return res.status(403).json({ message: 'Only sellers can upload resources' });
    if (!req.file) return res.status(400).json({ message: 'Product document file is required' });
    
    const { title, description, price, category, format } = req.body;
    
    // Abstracted upload logic straight from memory pipeline to Cloud bucket
    const fileUrl = await uploadToCloud(req.file);
    
    const product = await prisma.product.create({
      data: {
        title,
        description,
        price: parseFloat(price),
        category,
        format,
        fileUrl,
        sellerId: req.userId
      }
    });
    
    res.status(201).json(product);
  } catch (err: any) {
    next(err);
  }
});

/* ================= STRIPE (Mounted from Routes) ================= */
// Auth required for checkout initialization
app.use('/api', authMiddleware, checkoutRouter);

/* ================= MODERATION ================= */

app.post('/api/moderation/report', authMiddleware, async (req: any, res: any, next: any) => {
  try {
    const { targetType, targetId, reason } = req.body;
    const report = await prisma.moderationReport.create({
      data: {
        reporterId: req.userId,
        targetType,
        targetId,
        reason
      }
    });
    res.status(201).json({ message: 'Report submitted successfully', reportId: report.id });
  } catch (err: any) {
    next(err);
  }
});

/* ================= GLOBAL ERROR HANDLING ================= */
app.use((err: any, req: any, res: any, next: any) => {
  console.error('[Global Error Router Sink:]', err);
  if (res.headersSent) return next(err);

  res.status(err.status || 500).json({
    message: err.message || 'Internal Server Error',
    ...(config.NODE_ENV === 'development' ? { stack: err.stack } : {})
  });
});

app.listen(config.PORT, () => console.log(`API Server running on http://localhost:${config.PORT}`));
