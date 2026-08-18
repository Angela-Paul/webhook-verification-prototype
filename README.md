# Webhook Verification Prototype

## What this is
A solo prototype built for PLP Academy's "Meridian Pivot" evaluation (Assignment 1), demonstrating HMAC signature verification for incoming webhooks — simulating how Northstar Retail Co.'s inventory sync service would confirm that a stock update webhook genuinely came from a trusted source and wasn't tampered with in transit.

## How it works
- `server.js` — an Express server exposing a `POST /webhook/stock-update` endpoint. It reads the raw request body, recalculates an HMAC-SHA256 signature using a shared secret, and compares it against the `X-Northstar-Signature` header using a timing-safe comparison. Requests with a missing or invalid signature are rejected.
- `sender.js` — simulates the sending system (e.g. a warehouse API). It builds a sample stock update payload, signs it with the same shared secret, and sends it to the server.

## How to run it
1. Install dependencies: `npm install`
2. In one terminal, start the server: `node server.js`
3. In a second terminal, run the sender: `node sender.js`
4. Expected output: `{ received: true }` in the sender terminal, and a "Verified stock update" log in the server terminal.

## Testing signature rejection
To confirm the verification actually rejects tampered requests, `sender.js` includes a commented-out line (`tamperedSignature`) that corrupts the signature before sending. Swapping the header to use it and re-running produces `{ error: 'Invalid signature' }` — proof the check works both ways (accepts valid, rejects invalid).

## Key concept
Webhook signature verification uses a secret known only to sender and receiver. The sender hashes the payload with that secret (HMAC-SHA256) and sends the result alongside the data. The receiver repeats the same hash on their end — if the two match, the payload is authentic and unmodified. A timing-safe comparison (`crypto.timingSafeEqual`) is used instead of a normal equality check to avoid leaking information through response-time differences.