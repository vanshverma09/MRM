import express from 'express';
import Razorpay from 'razorpay';
import crypto from 'crypto';
import { PrismaClient } from '@prisma/client';

const router = express.Router();
const prisma = new PrismaClient();

const razorpay = new Razorpay({
  key_id: process.env.RAZORPAY_KEY_ID || 'dummy_key_id',
  key_secret: process.env.RAZORPAY_KEY_SECRET || 'dummy_key_secret',
});

// 1. Create Order (Online Payment)
router.post('/create-order', async (req, res) => {
  try {
    const { userId, totalAmount, address, items } = req.body;

    // Create Razorpay Order
    const options = {
      amount: Math.round(totalAmount * 100), // amount in paise
      currency: "INR",
      receipt: `receipt_order_${Date.now()}`
    };

    const razorpayOrder = await razorpay.orders.create(options);

    // Save to Database as PENDING
    const newOrder = await prisma.order.create({
      data: {
        userId,
        status: "PENDING",
        paymentMethod: "ONLINE",
        paymentStatus: "PENDING",
        address,
        total: totalAmount,
        // Because razorpayId is on Payment in the new schema, we update Order.razorpayId or Payment table
        // Wait, I put razorpayId on the Payment table in the schema? Let's check my previous schema.
        // I put `razorpayOrderId` on the Payment model, and `Payment` has 1-1 with Order.
        payment: {
          create: {
            razorpayOrderId: razorpayOrder.id,
            status: "PENDING"
          }
        },
        items: {
          create: items.map((item: any) => ({
            productId: item.productId,
            quantity: item.quantity,
            price: item.price
          }))
        }
      }
    });

    res.status(200).json({ success: true, order: razorpayOrder, dbOrderId: newOrder.id });
  } catch (error) {
    console.error('Error creating Razorpay order:', error);
    res.status(500).json({ success: false, message: 'Server Error' });
  }
});

// 2. Verify Payment Signature
router.post('/verify', async (req, res) => {
  try {
    const { razorpay_order_id, razorpay_payment_id, razorpay_signature, dbOrderId } = req.body;
    const secret = process.env.RAZORPAY_KEY_SECRET || 'dummy_key_secret';

    const body = razorpay_order_id + "|" + razorpay_payment_id;
    const expectedSignature = crypto
      .createHmac('sha256', secret)
      .update(body.toString())
      .digest('hex');

    const isAuthentic = expectedSignature === razorpay_signature;

    if (isAuthentic) {
      // Payment is successful, update Order and Payment tables
      await prisma.$transaction([
        prisma.order.update({
          where: { id: dbOrderId },
          data: { paymentStatus: 'SUCCESS', status: 'PACKAGING' } // Move status to packaging
        }),
        prisma.payment.update({
          where: { orderId: dbOrderId }, // since orderId is unique
          data: {
            paymentId: razorpay_payment_id,
            status: 'SUCCESS'
          }
        })
      ]);

      res.status(200).json({ success: true, message: 'Payment verified successfully' });
    } else {
      // Signature mismatch
      await prisma.order.update({
        where: { id: dbOrderId },
        data: { paymentStatus: 'FAILED' }
      });
      await prisma.payment.update({
        where: { orderId: dbOrderId },
        data: { status: 'FAILED' }
      });
      res.status(400).json({ success: false, message: 'Invalid signature' });
    }
  } catch (error) {
    console.error('Error verifying payment:', error);
    res.status(500).json({ success: false, message: 'Server Error' });
  }
});

// 3. Cash on Delivery (COD) Flow
router.post('/cod-order', async (req, res) => {
  try {
    const { userId, totalAmount, address, items } = req.body;

    // Create Order directly as COD Pending
    const newOrder = await prisma.order.create({
      data: {
        userId,
        status: "PENDING",
        paymentMethod: "COD",
        paymentStatus: "PENDING",
        address,
        total: totalAmount,
        items: {
          create: items.map((item: any) => ({
            productId: item.productId,
            quantity: item.quantity,
            price: item.price
          }))
        }
      }
    });

    res.status(200).json({ success: true, message: 'COD Order placed successfully', order: newOrder });
  } catch (error) {
    console.error('Error creating COD order:', error);
    res.status(500).json({ success: false, message: 'Server Error' });
  }
});

export default router;
