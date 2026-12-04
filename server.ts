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

interface EnquirySubmissionPayload {
  reference?: string;
  fullName: string;
  emailAddress: string;
  contactNumber: string;
  travellingFrom: string;
  selectedDestination: string;
  customDestinationText?: string;
  arrivalDate: string;
  departureDate: string;
  adultsCount: number;
  childrenCount: number;
  selectedExperiences: string[];
  flightAssistance: string;
  additionalInfo?: string;
  cartSummary?: Array<{
    title: string;
    packageTier: string;
    attractions: string[];
    estimateLabel: string;
  }>;
  combinedEstimateLabel?: string;
}

const recordedQuotations: QuotationSubmissionPayload[] = [];
const recordedEnquiries: Array<EnquirySubmissionPayload & { reference: string; createdAt: string }> =
  [];

function getMailTransportConfig() {
  const gmailUser = process.env.GMAIL_USER?.trim();
  const gmailAppPassword = process.env.GMAIL_APP_PASSWORD?.trim();

  if (gmailUser && gmailAppPassword) {
    const recipient = process.env.CONTACT_EMAIL?.trim() || gmailUser;
    return {
      host: 'smtp.gmail.com',
      port: 465,
      secure: true,
      user: gmailUser,
      pass: gmailAppPassword,
      recipient,
    };
  }

  const smtpUser = process.env.SMTP_USER?.trim();
  const smtpPass = process.env.SMTP_PASS?.trim();
  const inferredGmail = Boolean(smtpUser && smtpUser.toLowerCase().endsWith('@gmail.com'));
  const smtpHost = process.env.SMTP_HOST?.trim() || (inferredGmail ? 'smtp.gmail.com' : '');
  const smtpPort = Number(process.env.SMTP_PORT) || (smtpHost === 'smtp.gmail.com' ? 465 : 587);
  const recipient = process.env.CONTACT_EMAIL?.trim() || smtpUser || '';

  if (smtpHost && smtpUser && smtpPass && recipient) {
    return {
      host: smtpHost,
      port: smtpPort,
      secure: smtpPort === 465,
      user: smtpUser,
      pass: smtpPass,
      recipient,
    };
  }

  return null;
}

function createMailTransporter() {
  const cfg = getMailTransportConfig();
  if (!cfg) return null;

  const transporter = nodemailer.createTransport({
    host: cfg.host,
    port: cfg.port,
    secure: cfg.secure,
    auth: {
      user: cfg.user,
      pass: cfg.pass,
    },
  });

  return { transporter, cfg };
}

async function startServer() {
  const app = express();
  const PORT = Number(process.env.PORT) || 3000;

  app.use(express.json({ limit: '1mb' }));

  app.get('/api/health', (_req, res) => {
    const mailReady = Boolean(getMailTransportConfig());
    res.json({ status: 'ok', emailConfigured: mailReady });
  });

  app.post('/api/enquiries', async (req, res) => {
    const payload = req.body as EnquirySubmissionPayload | undefined;

    if (
      !payload ||
      !payload.fullName?.trim() ||
      !payload.emailAddress?.trim() ||
      !payload.contactNumber?.trim() ||
      !payload.travellingFrom?.trim() ||
      !payload.selectedDestination?.trim() ||
      !payload.arrivalDate?.trim() ||
      !payload.departureDate?.trim()
    ) {
      return res.status(400).json({
        ok: false,
        emailSent: false,
        message: 'Please complete all required travel and contact details before submitting.',
      });
    }

    const reference =
      payload.reference?.trim() ||
      `G2A-ENQ-${Date.now().toString(36).toUpperCase()}`;

    recordedEnquiries.push({
      ...payload,
      reference,
      createdAt: new Date().toISOString(),
    });

    const mailSetup = createMailTransporter();
    if (mailSetup) {
      const { transporter, cfg } = mailSetup;
      const cartText =
        payload.cartSummary && payload.cartSummary.length > 0
          ? payload.cartSummary
              .map(
                (item) =>
                  `  - ${item.title} [${item.packageTier} Package]: ${
                    item.attractions.length > 0
                      ? item.attractions.join(', ')
                      : 'Base transport & hospitality'
                  } (${item.estimateLabel})`
              )
              .join('\n')
          : '  None selected in itinerary cart';

      try {
        await transporter.sendMail({
          from: `"Group2Africa Website" <${cfg.user}>`,
          to: cfg.recipient,
          replyTo: payload.emailAddress.trim(),
          subject: `New Group2Africa Enquiry (${reference}) — ${payload.fullName.trim()}`,
          text: [
            `Reference: ${reference}`,
            `Full Name: ${payload.fullName.trim()}`,
            `Email: ${payload.emailAddress.trim()}`,
            `Phone / WhatsApp: ${payload.contactNumber.trim()}`,
            `Travelling From: ${payload.travellingFrom.trim()}`,
            `Primary Destination: ${payload.selectedDestination.trim()}${
              payload.customDestinationText?.trim()
                ? ` (${payload.customDestinationText.trim()})`
                : ''
            }`,
            `Travel Dates: ${payload.arrivalDate} to ${payload.departureDate}`,
            `Travellers: ${payload.adultsCount} Adult(s), ${payload.childrenCount} Child(ren)`,
            `Selected Experiences: ${payload.selectedExperiences.join(', ')}`,
            `International Flight Assistance: ${payload.flightAssistance}`,
            '',
            'Selected Itinerary Cart:',
            cartText,
            ...(payload.combinedEstimateLabel
              ? [`Combined Indicative Estimate: ${payload.combinedEstimateLabel}`]
              : []),
            '',
            `Additional Notes: ${payload.additionalInfo?.trim() || 'None'}`,
          ].join('\n'),
        });

        return res.json({
          ok: true,
          recorded: true,
          emailSent: true,
          reference,
          message: `Thank you! Your enquiry (${reference}) has been sent directly to our Group2Africa travel team.`,
        });
      } catch (err) {
        console.error('Failed to send enquiry email via SMTP:', err);
        return res.status(502).json({
          ok: true,
          recorded: true,
          emailSent: false,
          reference,
          message:
            'Your enquiry was logged, but direct email delivery failed. You can still send it using Gmail below.',
        });
      }
    }

    return res.json({
      ok: true,
      recorded: true,
      emailSent: false,
      reference,
      message: `Your enquiry (${reference}) has been validated and logged. Direct email delivery is waiting for server Gmail SMTP configuration (GMAIL_USER & GMAIL_APP_PASSWORD).`,
    });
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

    const mailSetup = createMailTransporter();
    if (mailSetup) {
      const { transporter, cfg } = mailSetup;
      try {
        const itineraryText = payload.itinerary
          .map(
            (group) =>
              `${group.categoryTitle}:\n` +
              group.activities
                .map(
                  (a) =>
                    `  - ${a.name}${a.ticketOption ? ` (${a.ticketOption})` : ''} [${a.statusLabel}]`
                )
                .join('\n')
          )
          .join('\n\n');

        await transporter.sendMail({
          from: `"Group2Africa Website" <${cfg.user}>`,
          to: cfg.recipient,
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
