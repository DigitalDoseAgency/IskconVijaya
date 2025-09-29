import { Router } from 'express';
const router = Router();
import { createOrder, verifyPayment } from '../controllers/paymentController';

router.post('/create-order', createOrder);
router.post('/verify-payment', verifyPayment);

export default router;