import { jsPDF } from 'jspdf';
import {
  COMPANY_CONTACT,
  GROUP2AFRICA_CONFIG,
  PRICING_DISCLAIMER,
  QuotationCalculation,
  formatZar,
} from '../config/pricingConfig';

export interface CustomerDetails {
  fullName: string;
  email: string;
  countryCode: string;
  phone: string;
  travelDate: string;
  adults: number;
  children: number;
  collectionAddress: string;
  specialRequests: string;
}

export function generateQuotationPdf(params: {
  reference: string;
  createdAt: string;
  customer: CustomerDetails;
  calculation: QuotationCalculation;
}): void {
  const { reference, createdAt, customer, calculation } = params;
  const doc = new jsPDF({ unit: 'pt', format: 'a4' });
  const pageWidth = doc.internal.pageSize.getWidth();
  const pageHeight = doc.internal.pageSize.getHeight();
  const margin = 44;
  const contentWidth = pageWidth - margin * 2;
  let y = 44;

  const ensureSpace = (needed: number) => {
    if (y + needed > pageHeight - 48) {
      doc.addPage();
      y = 48;
    }
  };

  // Header Banner
  doc.setFillColor(24, 59, 115); // brand-navy #183B73
  doc.rect(0, 0, pageWidth, 88, 'F');

  doc.setTextColor(255, 181, 153); // dark-secondary #FFB599
  doc.setFont('helvetica', 'bold');
  doc.setFontSize(22);
  doc.text('Group2Africa', margin, 40);

  doc.setTextColor(255, 255, 255);
  doc.setFont('helvetica', 'normal');
  doc.setFontSize(10);
  doc.text(COMPANY_CONTACT.slogan + ' · ' + COMPANY_CONTACT.location, margin, 58);

  doc.setFont('helvetica', 'bold');
  doc.setFontSize(11);
  doc.text('TOUR QUOTATION', pageWidth - margin, 38, { align: 'right' });
  doc.setFont('helvetica', 'normal');
  doc.setFontSize(9.5);
  doc.text(`Ref: ${reference}`, pageWidth - margin, 54, { align: 'right' });
  doc.text(`Date: ${createdAt}`, pageWidth - margin, 68, { align: 'right' });

  y = 112;

  // Placeholder disclaimer banner
  doc.setFillColor(242, 243, 255);
  doc.setDrawColor(196, 197, 214);
  const disclaimerLines = doc.splitTextToSize(PRICING_DISCLAIMER, contentWidth - 20);
  const disclaimerHeight = disclaimerLines.length * 12 + 16;
  doc.roundedRect(margin, y, contentWidth, disclaimerHeight, 4, 4, 'FD');
  doc.setTextColor(30, 36, 51);
  doc.setFont('helvetica', 'normal');
  doc.setFontSize(8.5);
  doc.text(disclaimerLines, margin + 10, y + 15);
  y += disclaimerHeight + 18;

  // Customer & Package Summary
  doc.setTextColor(30, 36, 51);
  doc.setFont('helvetica', 'bold');
  doc.setFontSize(12);
  doc.text('Customer & Trip Information', margin, y);
  y += 16;

  doc.setFont('helvetica', 'normal');
  doc.setFontSize(9.5);
  const infoRows: Array<[string, string]> = [
    ['Full Name', customer.fullName],
    ['Email Address', customer.email],
    ['Contact Number', `${customer.countryCode} ${customer.phone}`],
    ['Travel Date', customer.travelDate],
    ['Travellers', `${customer.adults} Adult(s), ${customer.children} Child(ren)`],
    ['Collection Address', customer.collectionAddress],
    ['Selected Package', `${calculation.packageConfig.name} — ${calculation.packageConfig.tagline}`],
  ];
  if (customer.specialRequests.trim()) {
    infoRows.push(['Special Requests', customer.specialRequests.trim()]);
  }

  for (const [label, val] of infoRows) {
    ensureSpace(18);
    doc.setFont('helvetica', 'bold');
    doc.setTextColor(89, 96, 109);
    doc.text(`${label}:`, margin, y);
    doc.setFont('helvetica', 'normal');
    doc.setTextColor(30, 36, 51);
    const wrapped = doc.splitTextToSize(val, contentWidth - 135);
    doc.text(wrapped, margin + 135, y);
    y += Math.max(15, wrapped.length * 12 + 4);
  }

  y += 10;
  ensureSpace(40);
  doc.setDrawColor(196, 197, 214);
  doc.line(margin, y, pageWidth - margin, y);
  y += 20;

  // Itinerary Grouped by Category
  doc.setFont('helvetica', 'bold');
  doc.setFontSize(12);
  doc.setTextColor(30, 36, 51);
  doc.text('Proposed Itinerary & Selected Activities', margin, y);
  y += 16;

  if (calculation.activityLines.length === 0) {
    doc.setFont('helvetica', 'italic');
    doc.setFontSize(9.5);
    doc.setTextColor(89, 96, 109);
    doc.text('Custom flexible transport route (no specific stops selected yet).', margin, y);
    y += 18;
  } else {
    for (const category of GROUP2AFRICA_CONFIG.categories) {
      const lines = calculation.activityLines.filter(
        (l) => l.activity.categoryId === category.id
      );
      if (lines.length === 0) continue;

      ensureSpace(32);
      doc.setFont('helvetica', 'bold');
      doc.setFontSize(10.5);
      doc.setTextColor(200, 68, 9); // brand-orange #C84409
      doc.text(category.title, margin, y);
      y += 14;

      for (const line of lines) {
        ensureSpace(22);
        doc.setFont('helvetica', 'normal');
        doc.setFontSize(9.2);
        doc.setTextColor(30, 36, 51);
        const label =
          '• ' +
          line.activity.name +
          (line.ticketOptionLabel ? ` (${line.ticketOptionLabel})` : '');
        const priceDisplay = line.customerPayable
          ? `Venue est: ${formatZar(line.customerPayableCost)}`
          : line.group2AfricaCost > 0
            ? formatZar(line.group2AfricaCost)
            : line.statusLabel;

        doc.text(label, margin + 8, y);
        doc.setFont('helvetica', 'bold');
        doc.setTextColor(line.customerPayable ? 89 : 30, line.customerPayable ? 96 : 36, line.customerPayable ? 109 : 51);
        doc.text(priceDisplay, pageWidth - margin, y, { align: 'right' });
        y += 14;
      }
      y += 6;
    }
  }

  // Cost Breakdown
  ensureSpace(120);
  y += 6;
  doc.setDrawColor(196, 197, 214);
  doc.line(margin, y, pageWidth - margin, y);
  y += 20;

  doc.setFont('helvetica', 'bold');
  doc.setFontSize(12);
  doc.setTextColor(30, 36, 51);
  doc.text('Quotation Cost Summary (ZAR)', margin, y);
  y += 18;

  const costRows: Array<[string, string]> = [
    ['Private Transport & Service Charge', formatZar(calculation.transportServiceCharge)],
    [`${calculation.packageConfig.name} Package Fee`, formatZar(calculation.packageCost)],
    [
      'Standard Entrance Tickets',
      calculation.packageConfig.id === 'bronze'
        ? 'Excluded (Customer-payable)'
        : calculation.packageConfig.id === 'gold'
          ? 'Included in Gold (R 0.00)'
          : formatZar(calculation.entranceTicketsTotal),
    ],
    [
      'Premium / Fast Track Upgrades',
      calculation.packageConfig.id === 'bronze'
        ? 'Excluded (Customer-payable)'
        : calculation.packageConfig.id === 'gold'
          ? 'Included where available (R 0.00)'
          : formatZar(calculation.premiumUpgradesTotal),
    ],
    ['Optional & Specialist Experiences', formatZar(calculation.optionalActivitiesTotal)],
    [
      'Lunch & Bottled Water',
      calculation.packageConfig.id === 'gold'
        ? 'Included in Gold (R 0.00)'
        : calculation.packageConfig.id === 'silver'
          ? calculation.lunchIncluded
            ? `Water Included · Lunch ${formatZar(calculation.lunchCost)}`
            : 'Water Included · Lunch Excluded'
          : 'Excluded (Customer-payable)',
    ],
  ];

  doc.setFontSize(9.5);
  for (const [label, amount] of costRows) {
    ensureSpace(16);
    doc.setFont('helvetica', 'normal');
    doc.setTextColor(89, 96, 109);
    doc.text(label, margin, y);
    doc.setFont('helvetica', 'bold');
    doc.setTextColor(30, 36, 51);
    doc.text(amount, pageWidth - margin, y, { align: 'right' });
    y += 15;
  }

  y += 6;
  ensureSpace(48);
  doc.setFillColor(245, 246, 248);
  doc.roundedRect(margin, y, contentWidth, 34, 4, 4, 'F');
  doc.setFont('helvetica', 'bold');
  doc.setFontSize(11.5);
  doc.setTextColor(24, 59, 115);
  doc.text('Total Estimated Group2Africa Quotation', margin + 12, y + 21);
  doc.setTextColor(200, 68, 9);
  doc.text(formatZar(calculation.group2AfricaTotalZar), pageWidth - margin - 12, y + 21, {
    align: 'right',
  });
  y += 44;

  if (calculation.customerPayableExtrasZar > 0) {
    ensureSpace(26);
    doc.setFont('helvetica', 'bold');
    doc.setFontSize(9.5);
    doc.setTextColor(89, 96, 109);
    doc.text('Estimated Customer-Payable Venue Extras (Excluded Above):', margin, y);
    doc.text(formatZar(calculation.customerPayableExtrasZar), pageWidth - margin, y, {
      align: 'right',
    });
    y += 18;
  }

  // Included / Excluded Services
  ensureSpace(70);
  y += 6;
  doc.setFont('helvetica', 'bold');
  doc.setFontSize(10.5);
  doc.setTextColor(30, 36, 51);
  doc.text('Included Services', margin, y);
  y += 14;
  doc.setFont('helvetica', 'normal');
  doc.setFontSize(9);
  for (const item of calculation.includedServices) {
    ensureSpace(14);
    doc.text(`• ${item}`, margin + 8, y);
    y += 13;
  }

  if (calculation.excludedServices.length > 0) {
    y += 6;
    ensureSpace(40);
    doc.setFont('helvetica', 'bold');
    doc.setFontSize(10.5);
    doc.text('Excluded / Customer-Payable Services', margin, y);
    y += 14;
    doc.setFont('helvetica', 'normal');
    doc.setFontSize(9);
    for (const item of calculation.excludedServices) {
      ensureSpace(14);
      doc.text(`• ${item}`, margin + 8, y);
      y += 13;
    }
  }

  // Terms and Conditions
  y += 10;
  ensureSpace(70);
  doc.setDrawColor(196, 197, 214);
  doc.line(margin, y, pageWidth - margin, y);
  y += 16;
  doc.setFont('helvetica', 'bold');
  doc.setFontSize(10);
  doc.setTextColor(30, 36, 51);
  doc.text('Terms & Conditions', margin, y);
  y += 13;
  doc.setFont('helvetica', 'normal');
  doc.setFontSize(8.2);
  doc.setTextColor(89, 96, 109);
  const terms = [
    '1. This document is an estimated quotation using configurable placeholder rates and does not constitute a confirmed booking until verified by Group2Africa.',
    '2. Table Mountain Cableway, Robben Island ferries, Seal Island cruises, Chapman’s Peak Drive, and Tandem Paragliding are weather dependent.',
    '3. Safari and wildlife reserve excursions take place in natural habitats; wildlife sightings are natural and cannot be guaranteed.',
    '4. Contact: ' + COMPANY_CONTACT.emailPlaceholder + ' | Tel: ' + COMPANY_CONTACT.phonePlaceholder,
  ];
  for (const t of terms) {
    const wrapped = doc.splitTextToSize(t, contentWidth);
    ensureSpace(wrapped.length * 11 + 4);
    doc.text(wrapped, margin, y);
    y += wrapped.length * 11 + 3;
  }

  doc.save(`Group2Africa-Quotation-${reference}.pdf`);
}
