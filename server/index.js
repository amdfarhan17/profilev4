import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import express from 'express';
import cors from 'cors';
import dotenv from 'dotenv';
import nodemailer from 'nodemailer';

dotenv.config();

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const distDir = path.resolve(__dirname, '..', 'dist');

const app = express();
const PORT = Number(process.env.PORT) || 5000;

app.use(cors());
app.use(express.json({ limit: '32kb' }));

function isSmtpConfigured() {
  const { SMTP_HOST, SMTP_USER, SMTP_PASS } = process.env;
  if (!SMTP_HOST || !SMTP_USER || !SMTP_PASS) return false;
  if (
    SMTP_USER.includes('your-smtp-email') ||
    SMTP_PASS.includes('your-app-password')
  ) {
    return false;
  }
  return true;
}

function validateContactPayload(body) {
  const errors = [];
  const name = typeof body?.name === 'string' ? body.name.trim() : '';
  const email = typeof body?.email === 'string' ? body.email.trim() : '';
  const subject = typeof body?.subject === 'string' ? body.subject.trim() : '';
  const message = typeof body?.message === 'string' ? body.message.trim() : '';

  if (name.length < 2 || name.length > 120) {
    errors.push('Name must be between 2 and 120 characters.');
  }
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email) || email.length > 180) {
    errors.push('A valid email address is required.');
  }
  if (subject.length < 3 || subject.length > 200) {
    errors.push('Subject must be between 3 and 200 characters.');
  }
  if (message.length < 10 || message.length > 5000) {
    errors.push('Message must be between 10 and 5000 characters.');
  }

  return { errors, data: { name, email, subject, message } };
}

app.get('/api/health', (_req, res) => {
  res.json({
    ok: true,
    smtpConfigured: isSmtpConfigured(),
  });
});

app.post('/api/contact', async (req, res) => {
  const { errors, data } = validateContactPayload(req.body);

  if (errors.length > 0) {
    return res.status(400).json({
      ok: false,
      code: 'VALIDATION_ERROR',
      error: errors[0],
      errors,
    });
  }

  if (!isSmtpConfigured()) {
    return res.status(503).json({
      ok: false,
      code: 'EMAIL_SERVICE_UNCONFIGURED',
      error:
        'Email delivery is not yet configured on the server (SMTP credentials missing in .env). Please email farhanpvt2005@gmail.com directly.',
    });
  }

  const port = Number(process.env.SMTP_PORT) || 465;
  const secure =
    process.env.SMTP_SECURE !== undefined
      ? process.env.SMTP_SECURE === 'true'
      : port === 465;

  const transporter = nodemailer.createTransport({
    host: process.env.SMTP_HOST,
    port,
    secure,
    auth: {
      user: process.env.SMTP_USER,
      pass: process.env.SMTP_PASS,
    },
  });

  const recipient = process.env.CONTACT_TO_EMAIL || 'farhanpvt2005@gmail.com';

  try {
    await transporter.sendMail({
      from: `"Website Contact (${data.name})" <${process.env.SMTP_USER}>`,
      to: recipient,
      replyTo: data.email,
      subject: `[Personal Website] ${data.subject}`,
      text: [
        `Name: ${data.name}`,
        `Email: ${data.email}`,
        `Subject: ${data.subject}`,
        '',
        'Message:',
        data.message,
      ].join('\n'),
    });

    return res.status(200).json({
      ok: true,
      message: `Thank you, ${data.name}. Your message has been sent to ${recipient}.`,
    });
  } catch (err) {
    console.error('Contact mail delivery error:', err);
    return res.status(502).json({
      ok: false,
      code: 'MAIL_DELIVERY_FAILED',
      error:
        'Failed to deliver your message via SMTP. Please try again or email farhanpvt2005@gmail.com directly.',
    });
  }
});

// Serve built Vite frontend in production when dist exists
if (fs.existsSync(distDir)) {
  app.use(express.static(distDir));
  app.get('*', (req, res, next) => {
    if (req.path.startsWith('/api/')) return next();
    res.sendFile(path.join(distDir, 'index.html'));
  });
}

app.listen(PORT, () => {
  console.log(`Server listening on http://localhost:${PORT}`);
});
