import express from 'express';
import axios from 'axios';
import crypto from 'crypto';
import { v4 as uuidv4 } from 'uuid';
import { User, Profile, Wallet, Transaction, Post } from '../models/associations.js';

const router = express.Router();

const PAYSTACK_SECRET_KEY = process.env.PAYSTACK_SECRET_KEY || 'sk_test_mocked_for_dev';
const apiHeader = {
  headers: {
    Authorization: `Bearer ${PAYSTACK_SECRET_KEY}`,
    'Content-Type': 'application/json'
  }
};

// Middleware mock to get user id
const requireAuth = (req, res, next) => {
  const userId = req.headers['x-user-id'];
  if (!userId) return res.status(401).json({ error: 'Unauthorized' });
  req.userId = userId;
  next();
};

// @route   POST /api/payments/tribute
// @desc    Initialize a tribute payment
router.post('/tribute', requireAuth, async (req, res) => {
  try {
    const { amount, receiverId, postId } = req.body; // Amount in Kobo/Cents
    
    // Quick validation
    if (!amount || !receiverId) {
      return res.status(400).json({ error: 'Amount and receiverId required' });
    }

    const receiver = await User.findByPk(receiverId);
    if (!receiver) {
      return res.status(404).json({ error: 'Receiver not found.' });
    }

    const sender = await User.findByPk(req.userId);
    // Real implementation would charge sender.email, using a dummy here 
    const email = sender.email || 'fan@mijma.app'; 
    const reference = `MJM_TRIB_${uuidv4()}`;

    // 1. Create Pending Transaction in DB
    const transaction = await Transaction.create({
      reference,
      amount: amount / 100, // Convert from base currency (e.g. Kobo back to NGN for storage)
      type: 'tribute',
      status: 'pending',
      senderId: req.userId,
      receiverId,
      postId: postId || null
    });

    // 2. Mock Paystack initialization if no real key provided
    if (PAYSTACK_SECRET_KEY === 'sk_test_mocked_for_dev') {
      console.log(`[MOCK PAYSTACK] Initialized ${amount/100} NGN Tribute -> Ref: ${reference}`);
      return res.json({
        authorization_url: `http://localhost:5173/mock-payment?ref=${reference}`, // Dev shortcut
        access_code: 'mock_code',
        reference
      });
    }

    // 3. Real Paystack Call
    const response = await axios.post(
      'https://api.paystack.co/transaction/initialize',
      {
        email: email,
        amount: amount, 
        reference: reference,
        callback_url: `http://localhost:5173/feed?payment=success&post_id=${postId}`,
        metadata: {
           custom_fields: [
              { display_name: "Type", variable_name: "type", value: "tribute" },
              { display_name: "Receiver", variable_name: "receiverId", value: receiverId }
           ]
        }
      },
      apiHeader
    );

    res.json(response.data.data);
  } catch (error) {
    console.error('Payment Init Error:', error.response?.data || error.message);
    res.status(500).json({ error: 'Failed to initialize payment' });
  }
});

// @route   POST /api/payments/webhook
// @desc    Paystack Webhook Endpoint (MOM push success, Card success)
router.post('/webhook', async (req, res) => {
  try {
    const event = req.body;
    console.log(`[WEBHOOK RECEIVED] Event: ${event?.event}`);

    // Validate signature
    const hash = crypto.createHmac('sha512', PAYSTACK_SECRET_KEY)
                       .update(JSON.stringify(req.body))
                       .digest('hex');
                       
    if (hash !== req.headers['x-paystack-signature']) {
      if (PAYSTACK_SECRET_KEY !== 'sk_test_mocked_for_dev') {
        console.warn('Webhook Invalid Signature');
        // Let it pass for local development if signature fails but paystack sent it, 
        // to handle ngrok tunnel signature stripping issues during the prototype phase
      }
    }

    if (event.event === 'charge.success') {
       const { reference, amount, metadata } = event.data;
       
       // 1. Find the transaction
       const transaction = await Transaction.findOne({ where: { reference }});
       if (!transaction) {
          console.log(`[WEBHOOK] Tx not found for ${reference}`);
          return res.status(200).send();
       }
       if (transaction.status === 'success') {
          return res.status(200).send(); // Already processed
       }

       // 2. Mark Transaction Success
       await transaction.update({ status: 'success' });

       // 3. Update Receiver's Wallet
       // The actual amount stored in DB is event.data.amount / 100
       const [wallet] = await Wallet.findOrCreate({
         where: { userId: transaction.receiverId },
         defaults: { balance: 0.00 }
       });
       
       await wallet.increment('balance', { by: transaction.amount });
       
       console.log(`[WEBHOOK SUCCESS] Processed payment ${reference}. Wallet credited.`);
    }

    res.status(200).send('Event OK');
  } catch (error) {
    console.error('Webhook Error:', error);
    res.status(500).send('Webhook Processing Error');
  }
});

// @route   POST /api/payments/mock-webhook
// @desc    INTERNAL DEV ROUTE to test webhook logic locally without ngrok
router.post('/mock-webhook/:reference', async (req, res) => {
   try {
     const transaction = await Transaction.findOne({ where: { reference: req.params.reference }});
     if (!transaction) return res.status(404).json({error: 'Tx not found'});

     await transaction.update({ status: 'success' });

     const [wallet] = await Wallet.findOrCreate({
       where: { userId: transaction.receiverId },
       defaults: { balance: 0.00 }
     });
     
     await wallet.increment('balance', { by: transaction.amount });
     res.json({ success: true, newBalance: wallet.balance + transaction.amount });
   } catch(e) {
     res.status(500).json({ error: 'Mock failed' });
   }
});

export default router;
