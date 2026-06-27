import dotenv from 'dotenv';
dotenv.config();

// Ensure critical variables warn early in production
if (process.env.NODE_ENV === 'production') {
  if (!process.env.JWT_SECRET) console.warn('WARNING: JWT_SECRET is missing. Falling back to default in production!');
  if (!process.env.AWS_ACCESS_KEY_ID) console.warn('WARNING: AWS S3 credentials missing');
  if (!process.env.STRIPE_SECRET_KEY) console.warn('WARNING: Stripe Keys missing');
}

export const config = {
  NODE_ENV: process.env.NODE_ENV || 'development',
  PORT: process.env.PORT || 5000,
  FRONTEND_URL: process.env.FRONTEND_URL || 'http://localhost:5173',
  JWT_SECRET: process.env.JWT_SECRET || 'super_secret_jwt_key_for_abhilekhya',
  db: {
    url: process.env.DATABASE_URL
  },
  aws: {
    region: process.env.AWS_REGION || 'us-east-1',
    accessKeyId: process.env.AWS_ACCESS_KEY_ID || '',
    secretAccessKey: process.env.AWS_SECRET_ACCESS_KEY || '',
    bucketName: process.env.AWS_S3_BUCKET || ''
  },
  stripe: {
    secretKey: process.env.STRIPE_SECRET_KEY || 'sk_test_mock',
    webhookSecret: process.env.STRIPE_WEBHOOK_SECRET || 'whsec_mock'
  }
};
