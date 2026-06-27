import { Router } from 'express';
import Stripe from 'stripe';
import { config } from '../config';
import { prisma } from '../db';

const router = Router();
const stripe = new Stripe(config.stripe.secretKey, { apiVersion: '2023-10-16' as any });

/* ================= STRIPE WEBHOOK ================= */
// MUST be mounted BEFORE express.json() in index.ts
router.post('/webhook', async (req: any, res: any) => {
  const sig = req.headers['stripe-signature'];
  let event: Stripe.Event;

  try {
    // Validate the raw request buffer against the Stripe signature
    event = stripe.webhooks.constructEvent(req.body, sig, config.stripe.webhookSecret);
  } catch (err: any) {
    console.error('Webhook signature verification failed:', err.message);
    return res.status(400).send(`Webhook Error: ${err.message}`);
  }

  if (event.type === 'checkout.session.completed') {
    const session = event.data.object as Stripe.Checkout.Session;
    const orderId = session.client_reference_id;

    if (orderId) {
      await prisma.order.update({
        where: { id: orderId },
        data: { status: 'PAID' }
      });
      console.log(`Order ${orderId} successfully marked as PAID from Webhook.`);
    }
  }

  res.send();
});

export { router as paymentWebhookRouter };

const checkoutRouter = Router();

/* ================= STRIPE CHECKOUT ================= */
checkoutRouter.post('/checkout', async (req: any, res: any, next: any) => {
  try {
    const { productId } = req.body;
    const product = await prisma.product.findUnique({ where: { id: productId } });
    
    if (!product) return res.status(404).json({ message: 'Product not found' });

    const userId = req.userId; 

    // Create the order locally initially as PENDING
    const order = await prisma.order.create({
      data: {
        buyerId: userId,
        productId: product.id,
        amount: product.price,
        status: 'PENDING',
        stripeId: '' 
      }
    });

    const session = await stripe.checkout.sessions.create({
      payment_method_types: ['card'],
      line_items: [
        {
          price_data: {
            currency: 'usd',
            product_data: {
              name: product.title,
              description: product.description,
            },
            unit_amount: Math.round(product.price * 100), // Stripe expects cents
          },
          quantity: 1,
        },
      ],
      mode: 'payment',
      success_url: `${config.FRONTEND_URL}/success?order_id=${order.id}`,
      cancel_url: `${config.FRONTEND_URL}/cancel`,
      client_reference_id: order.id,
    });

    await prisma.order.update({
      where: { id: order.id },
      data: { stripeId: session.id }
    });

    res.json({ url: session.url, orderId: order.id });
  } catch (err: any) {
    next(err);
  }
});

export { checkoutRouter };
