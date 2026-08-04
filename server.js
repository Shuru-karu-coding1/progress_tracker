import express from 'express';
import path from 'path';
import { fileURLToPath } from 'url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const app = express();
const PORT = process.env.PORT || 3000;

app.use(express.json());

// Security headers
app.use((req, res, next) => {
  res.setHeader('X-Content-Type-Options', 'nosniff');
  res.setHeader('X-Frame-Options', 'DENY');
  res.setHeader('X-XSS-Protection', '1; mode=block');
  next();
});

// API Endpoint to send SMS via Twilio API
app.post('/api/send-sms', async (req, res) => {
  const { to, message, accountSid, authToken, fromNumber } = req.body;

  if (!to || !message) {
    return res.status(400).json({ success: false, error: 'Phone number and message are required.' });
  }

  const sid = accountSid || process.env.TWILIO_ACCOUNT_SID;
  const token = authToken || process.env.TWILIO_AUTH_TOKEN;
  const from = fromNumber || process.env.TWILIO_PHONE_NUMBER;

  if (!sid || !token || !from) {
    // Return structured simulated SMS success if Twilio environment credentials are not yet set
    console.log(`📱 [SMS DISPATCH SIMULATION] To: ${to} | Message: "${message}"`);
    return res.json({
      success: true,
      simulated: true,
      message: `SMS simulated successfully to ${to}. Provide Twilio SID & Token to dispatch live carrier SMS.`
    });
  }

  try {
    const authHeader = 'Basic ' + Buffer.from(`${sid}:${token}`).toString('base64');
    const params = new URLSearchParams();
    params.append('To', to);
    params.append('From', from);
    params.append('Body', message);

    const response = await fetch(`https://api.twilio.com/2010-04-01/Accounts/${sid}/Messages.json`, {
      method: 'POST',
      headers: {
        'Authorization': authHeader,
        'Content-Type': 'application/x-www-form-urlencoded'
      },
      body: params.toString()
    });

    const data = await response.json();

    if (response.ok) {
      console.log(`📱 [SMS SENT SUCCESSFULLY] To: ${to} | Twilio SID: ${data.sid}`);
      return res.json({ success: true, simulated: false, sid: data.sid });
    } else {
      console.error('Twilio Error:', data);
      return res.status(400).json({ success: false, error: data.message || 'Twilio SMS failed.' });
    }
  } catch (err) {
    console.error('SMS Dispatch Error:', err);
    return res.status(500).json({ success: false, error: 'Failed to send SMS text message.' });
  }
});

// Serve static build assets from dist directory
const distPath = path.join(__dirname, 'dist');
app.use(express.static(distPath, { maxAge: '1y', etag: true }));

// Single Page Application fallback - serve index.html for all client routes
app.get('*', (req, res) => {
  res.sendFile(path.join(distPath, 'index.html'));
});

app.listen(PORT, '0.0.0.0', () => {
  console.log(`🚀 Production server running on http://localhost:${PORT}`);
});
