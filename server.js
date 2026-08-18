const express = require('express');
const crypto = require('crypto');
const app = express();
app.use(express.raw({type:'application/json'}));
const WEBHOOK_SECRET='northstar_shared_secret_123';

function verifySignature(payload, signatureHeader, secret) {
  const expectedSignature = crypto
    .createHmac('sha256', secret)
    .update(payload)
    .digest('hex');

  const sigBuffer = Buffer.from(signatureHeader, 'utf8');
  const expectedBuffer = Buffer.from(expectedSignature, 'utf8');

  if (sigBuffer.length !== expectedBuffer.length) return false;
  return crypto.timingSafeEqual(sigBuffer, expectedBuffer);
}
app.post('/webhook/stock-update', (req, res) => {
  const signature = req.headers['x-northstar-signature'];
  const rawBody = req.body;

  if (!signature) {
    return res.status(400).json({ error: 'Missing signature header' });
  }

  const isValid = verifySignature(rawBody, signature, WEBHOOK_SECRET);

  if (!isValid) {
    return res.status(401).json({ error: 'Invalid signature' });
  }

  const data = JSON.parse(rawBody.toString());
  console.log('Verified stock update:', data);

  res.status(200).json({ received: true });
});
app.listen(3000, () => console.log('Webhook receiver listening on port 3000'));