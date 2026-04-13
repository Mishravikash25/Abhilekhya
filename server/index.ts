import express from 'express';
import jwt from 'jsonwebtoken';
import bcrypt from 'bcrypt';
import cors from 'cors';
import multer from 'multer';
import Stripe from 'stripe';
import path from 'path';
import fs from 'fs';
import { prisma } from './db';
import helmet from 'helmet';
import rateLimit from 'express-rate-limit';

const app = express();
app.use(helmet());
app.use(helmet.crossOriginResourcePolicy({ policy: "cross-origin" })); // Allow serving assets to cross-origin frontend
app.use(cors());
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

const PORT = 5000;
const JWT_SECRET = 'super_secret_jwt_key_for_abhilekhya';

// Ensure uploads directory exists (local mock for S3)
const uploadsDir = path.join(__dirname, 'uploads');
if (!fs.existsSync(uploadsDir)) fs.mkdirSync(uploadsDir);

// Static hosting for uploaded files
app.use('/uploads', express.static(uploadsDir));

// Multer Config
const storage = multer.diskStorage({
  destination: (req, res, cb) => cb(null, uploadsDir),
  filename: (req, file, cb) => {
    cb(null, Date.now() + '-' + file.originalname.replace(/\s+/g, '_'));
  }
});
const upload = multer({ storage });

// Stripe Config (use mock key if env missing)
const stripe = new Stripe(process.env.STRIPE_SECRET_KEY || 'sk_test_mock', { apiVersion: '2023-10-16' as any });

/* ================= AUTHENTICATION ================= */

app.post('/api/auth/register', authLimiter, async (req, res) => {
  try {
    const { name, email, password, role } = req.body;
    
    const existing = await prisma.user.findUnique({ where: { email } });
    if (existing) return res.status(400).json({ message: 'User already exists' });
    
    const validRole = ['STUDENT', 'SELLER', 'ADMIN'].includes(role) ? role : 'STUDENT';
    const passwordHash = await bcrypt.hash(password, 10);
    
    const user = await prisma.user.create({
      data: { name, email, password: passwordHash, role: validRole }
    });
    
    const token = jwt.sign({ id: user.id, role: user.role }, JWT_SECRET, { expiresIn: '1d' });
    res.status(201).json({ token, user: { id: user.id, name: user.name, email: user.email, role: user.role } });
  } catch (err: any) {
    res.status(500).json({ message: err.message });
  }
});

app.post('/api/auth/login', authLimiter, async (req, res) => {
  try {
    const { email, password } = req.body;
    const user = await prisma.user.findUnique({ where: { email } });
    
    if (!user || !(await bcrypt.compare(password, user.password))) {
      return res.status(401).json({ message: 'Invalid credentials' });
    }
    
    const token = jwt.sign({ id: user.id, role: user.role }, JWT_SECRET, { expiresIn: '1d' });
    res.json({ token, user: { id: user.id, name: user.name, email: user.email, role: user.role } });
  } catch (err: any) {
    res.status(500).json({ message: err.message });
  }
});

/* ================= MIDDLEWARE ================= */

const authMiddleware = (req: any, res: any, next: any) => {
  const token = req.headers.authorization?.split(' ')[1];
  if (!token) return res.status(401).json({ message: 'No token provided' });
  
  jwt.verify(token, JWT_SECRET, (err: any, decoded: any) => {
    if (err) return res.status(403).json({ message: 'Failed to authenticate token' });
    req.userId = decoded.id;
    req.userRole = decoded.role;
    next();
  });
};

/* ================= USER ROUTES ================= */

app.get('/api/auth/me', authMiddleware, async (req: any, res: any) => {
  const user = await prisma.user.findUnique({ where: { id: req.userId } });
  if (!user) return res.status(404).json({ message: 'User not found' });
  res.json({ user: { id: user.id, name: user.name, email: user.email, role: user.role } });
});

app.get('/api/users/profile', authMiddleware, async (req: any, res: any) => {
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
});

/* ================= RESOURCE ENDPOINTS ================= */

app.get('/api/products', async (req: any, res: any) => {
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
    res.status(500).json({ message: err.message });
  }
});

app.post('/api/products', authMiddleware, upload.single('document'), async (req: any, res: any) => {
  if (req.userRole !== 'SELLER') return res.status(403).json({ message: 'Only sellers can upload resources' });
  
  try {
    const { title, description, price, category, format } = req.body;
    const fileUrl = req.file ? `/uploads/${req.file.filename}` : null;
    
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
    res.status(500).json({ message: err.message });
  }
});

/* ================= STRIPE CHECKOUT ================= */

app.post('/api/checkout', authMiddleware, async (req: any, res: any) => {
  const { productId } = req.body;
  try {
    const product = await prisma.product.findUnique({ where: { id: productId } });
    if (!product) return res.status(404).json({ message: 'Product not found' });

    // In a real app, generate a Stripe Checkout Session
    // For mock response we will return a fake URL
    const sessionUrl = `https://checkout.stripe.mock/pay/${product.id}_${Date.now()}`;
    
    // Also create the order locally initially as PENDING
    const order = await prisma.order.create({
      data: {
        buyerId: req.userId,
        productId: product.id,
        amount: product.price,
        status: 'PENDING',
        stripeId: `mock_pi_${Date.now()}`
      }
    });

    res.json({ url: sessionUrl, orderId: order.id });
  } catch (err: any) {
    res.status(500).json({ message: err.message });
  }
});

/* ================= MODERATION ================= */

app.post('/api/moderation/report', authMiddleware, async (req: any, res: any) => {
  const { targetType, targetId, reason } = req.body;
  try {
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
    res.status(500).json({ message: err.message });
  }
});

app.listen(PORT, () => console.log(`API Server running on http://localhost:${PORT}`));
