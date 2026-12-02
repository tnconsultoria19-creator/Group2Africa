import express from 'express';
import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';
import nodemailer from 'nodemailer';
import dotenv from 'dotenv';

dotenv.config();

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

interface QuotationSubmissionPayload {
  reference: string;
  createdAt: string;
  packageId: string;
  packageName: string;
  customer: {
    fullName: string;
    email: string;
    countryCode: string;
    phone: string;
    travelDate: string;
    adults: number;
    children: number;
    collectionAddress: string;
    specialRequests: string;
  };
  itinerary: Array<{
    categoryTitle: string;
    activities: Array<{
      name: string;
      ticketOption?: string;
      statusLabel: string;
      lineTotalZar: number;
    }>;
  }>;
  totals: {
    group2AfricaTotalZar: number;
    customerPayableExtrasZar: number;
    currency: string;
  };
}

const recordedQuotations: QuotationSubmissionPayload[] = [];

async function startServer() {
  const app = express();
  const PORT = Number(process.env.PORT) || 3000;

  app.use(express.json({ limit: '1mb' }));

  app.get('/api/health', (_req, res) => {
    const smtpConfigured = Boolean(
      process.env.SMTP_HOST && process.env.SMTP_USER && process.env.SMTP_PASS
    );
    res.json({ status: 'ok', emailConfigured: smtpConfigured });
  });

  app.post('/api/quotations', async (req, res) => {
    const payload = req.body as QuotationSubmissionPayload | undefined;

    if (
      !payload ||
      !payload.reference ||
      !payload.customer?.fullName?.trim() ||
      !payload.customer?.email?.trim() ||
      !payload.customer?.phone?.trim() ||
      !payload.customer?.travelDate?.trim() ||
      !payload.customer?.collectionAddress?.trim()
    ) {
      return res.status(400).json({
        ok: false,
        emailSent: false,
        message: 'Please complete all required customer and travel details before submitting.',
      });
    }

    recordedQuotations.push(payload);

    const smtpHost = process.env.SMTP_HOST;
    const smtpUser = process.env.SMTP_USER;
    const smtpPass = process.env.SMTP_PASS;
    const smtpPort = Number(process.env.SMTP_PORT) || 587;
    const recipient = process.env.CONTACT_EMAIL;

    if (smtpHost && smtpUser && smtpPass && recipient) {
      try {
        const transporter = nodemailer.createTransport({
          host: smtpHost,
          port: smtpPort,
          secure: smtpPort === 465,
          auth: {
            user: smtpUser,
            pass: smtpPass,
          },
        });

        const itineraryText = payload.itinerary
          .map(
            (group) =>
              `${group.categoryTitle}:\n` +
              group.activities
                .map((a) => `  - ${a.name}${a.ticketOption ? ` (${a.ticketOption})` : ''} [${a.statusLabel}]`)
                .join('\n')
          )
          .join('\n\n');

        await transporter.sendMail({
          from: smtpUser,
          to: recipient,
          replyTo: payload.customer.email,
          subject: `Group2Africa Quotation Request ${payload.reference} — ${payload.customer.fullName}`,
          text: [
            `Quotation Reference: ${payload.reference}`,
            `Package: ${payload.packageName}`,
            `Customer: ${payload.customer.fullName}`,
            `Email: ${payload.customer.email}`,
            `Phone: ${payload.customer.countryCode} ${payload.customer.phone}`,
            `Travel Date: ${payload.customer.travelDate}`,
            `Travellers: ${payload.customer.adults} Adult(s), ${payload.customer.children} Child(ren)`,
            `Collection Address: ${payload.customer.collectionAddress}`,
            `Special Requests: ${payload.customer.specialRequests || 'None'}`,
            '',
            'Selected Itinerary:',
            itineraryText || 'None selected',
            '',
            `Estimated Group2Africa Total: ZAR ${payload.totals.group2AfricaTotalZar.toFixed(2)} (Placeholder Rates)`,
            `Estimated Customer-Payable Extras: ZAR ${payload.totals.customerPayableExtrasZar.toFixed(2)}`,
          ].join('\n'),
        });

        return res.json({
          ok: true,
          recorded: true,
          emailSent: true,
          reference: payload.reference,
          message: `Quotation ${payload.reference} has been emailed to Group2Africa.`,
        });
      } catch (err) {
        console.error('Failed to send quotation email via SMTP:', err);
        return res.status(502).json({
          ok: true,
          recorded: true,
          emailSent: false,
          reference: payload.reference,
          message:
            'Your quotation was recorded, but automated email delivery failed. Please use the email or download fallback below.',
        });
      }
    }

    return res.json({
      ok: true,
      recorded: true,
      emailSent: false,
      reference: payload.reference,
      message:
        'Your quotation enquiry has been logged with reference ' +
        payload.reference +
        '. Automated email delivery is not configured yet—please send your PDF or copy the summary using the direct enquiry options below.',
    });
  });

  if (process.env.NODE_ENV !== 'production') {
    const { createServer: createViteServer } = await import('vite');
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: 'spa',
    });
    app.use(vite.middlewares);
  } else {
    const distDir = path.resolve(__dirname, 'dist');
    if (fs.existsSync(distDir)) {
      app.use(express.static(distDir));
      app.get('*', (_req, res) => {
        res.sendFile(path.join(distDir, 'index.html'));
      });
    }
  }

  app.listen(PORT, '0.0.0.0', () => {
    console.log(`Group2Africa server running on http://0.0.0.0:${PORT}`);
  });
}

startServer();
