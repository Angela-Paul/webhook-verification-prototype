Learning & Blocker Journal - Webhook Verification Prototype
1. What I knew before starting:

I had no prior hands-on experience with webhooks, Node.js, Express, or HMAC signatures before this task. I had also never used Command Prompt or pushed a project to GitHub from the command line on my own.

2. What I understand now
Webhooks:

A webhook is a way for one system to automatically notify another system the moment something changes, instead of the second system repeatedly asking, "Has anything changed yet?"

In this scenario, System A (a warehouse/inventory system) needs to alert System B (Northstar's support tool) whenever stock changes by pushing data directly rather than waiting to be asked.

Webhook verification:

Because anyone could send a fake request pretending to be System A, verification is how System B confirms a message is genuinely authentic and untampered.

Both systems agree on a secret code beforehand. The sender combines (hashes) the message together with the secret to produce a signature and sends both the message and the signature. The receiver repeats the same hashing process independently. If the two signatures match, the message is trusted; if not, it is rejected.

HMAC:

HMAC-SHA256 is the hashing method used in my prototype. I now understand that it takes the message and a shared secret to produce a fixed-length signature that is extremely difficult to recreate without knowing the secret.

Why raw body vs JSON matters:

Normally, Express automatically converts incoming JSON into a JavaScript object. However, signatures are calculated using the exact original bytes of a message, and even a small change, such as an extra space, changes the signature completely.

Because of this, I had to use express.raw() instead of the usual express.json() so that the request body remained unchanged until after verification was complete. This was one of the trickiest concepts for me because it was not obvious at first why the normal JSON parser would interfere with signature verification.

timingSafeEqual:

Instead of comparing signatures using a normal ===, the code uses crypto.timingSafeEqual(). I learned that this function prevents timing-based attacks by taking the same amount of time to compare values regardless of how many characters match.

How Node.js and Express relate:

Node.js allows JavaScript to run outside a web browser, making it possible to create a server on my computer. Express is a framework built on top of Node.js that makes common server tasks, such as creating routes and handling requests, much simpler than writing everything from scratch.

3. Where I got stuck, and how I worked through it
Installing Node.js:

This was my first real blocker. I initially assumed Node.js would appear as a normal application after installation. Instead, I learned that it works through Command Prompt.

My first attempt to check the installation using node -v returned a "not recognized" error, which showed that Node.js had not been installed correctly. I downloaded the correct Windows Installer (.msi) from nodejs.org, installed it, then closed and reopened Command Prompt before checking again successfully.

Using Command Prompt for the first time:

I had never used Command Prompt before, so simple tasks like navigating folders with cd and understanding the file path displayed in the terminal took some practice before they became comfortable.

Running two processes at once:

The project required one Command Prompt window to keep the server running continuously with node server.js, while another window was used to run node sender.js.

At one point I became confused about which Command Prompt window was still running the server and which one was available for typing commands. Once I understood that the server window needed to remain running, the workflow became much clearer.

A duplicate variable bug:

While testing rejection of invalid signatures, I accidentally created a second variable with the same name (signature) instead of creating a separate tampered version. I realized I needed to keep the original signature variable and use a separate tampered version for testing instead. I fixed this by commenting out the tampered test line while keeping the working version as the default state.

Git and GitHub setup:

Although Git was already installed, pushing a project to GitHub from Command Prompt required authentication that I had never completed before.

GitHub prompted me to authorize Git Credential Manager through the browser and later requested an email verification code before allowing the push. I completed both authentication steps and successfully uploaded the repository.

4. Resources used:

I used W3Schools (Node.js basics), the official Node.js documentation, Google searches, and YouTube tutorials on webhooks to understand the concepts and troubleshoot the prototype while testing it.

5. How I proved it works:

I tested the prototype in two different ways.

Test 1: Valid signature

The sender generated a correctly signed webhook request using the shared secret.

The server responded:

{ received: true }

This confirmed that legitimate webhook requests are accepted successfully.

Test 2: Tampered signature

I deliberately altered the signature so that it no longer matched the original request.

The server responded:

{ error: 'Invalid signature' }

This confirmed that the verification logic correctly rejects requests that fail authentication.

Testing both successful and failed scenarios gave me confidence that the verification process was actually working rather than simply accepting every request.

Reflection:

This assignment pushed me outside my comfort zone because I was learning several unfamiliar tools at once, including Node.js, Express, Command Prompt, Git, and webhook verification. By the end of the task, I was able to build, test, and publish a working webhook verification prototype while understanding how HMAC signatures help protect systems from accepting fake or altered requests.
