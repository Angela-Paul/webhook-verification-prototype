const crypto = require('crypto');

const SECRET = 'northstar_shared_secret_123';
const payload = JSON.stringify({ sku: 'NS-1042', stock: 87, updatedAt: new Date().toISOString() });

const signature = crypto.createHmac('sha256', SECRET).update(payload).digest('hex');

//const tamperedSignature = signature.slice(0, -1) '+';// used to test rejection of a tampared signature

fetch('http://localhost:3000/webhook/stock-update', {
  method: 'POST',
  headers: {
    'Content-Type': 'application/json',
    'X-Northstar-Signature': signature
  },
  body: payload
})
  .then(res => res.json())
  .then(data => console.log('Response from server:', data))
  .catch(err => console.error('Error:', err));