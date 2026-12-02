import React, { useState } from 'react';
import {
  COMPANY_CONTACT,
  GROUP2AFRICA_CONFIG,
  PRICING_DISCLAIMER,
  QuotationCalculation,
  formatZar,
} from '../config/pricingConfig';
import { CustomerDetails, generateQuotationPdf } from '../utils/pdfGenerator';

interface QuotationPreviewProps {
  reference: string;
  createdAt: string;
  customer: CustomerDetails;
  calculation: QuotationCalculation;
  onBackToEdit: () => void;
  onShowToast: (message: string) => void;
}

interface SubmissionState {
  submitting: boolean;
  submitted: boolean;
  emailSent: boolean;
  serverMessage: string | null;
}

export function QuotationPreview({
  reference,
  createdAt,
  customer,
  calculation,
  onBackToEdit,
  onShowToast,
}: QuotationPreviewProps) {
  const [submission, setSubmission] = useState<SubmissionState>({
    submitting: false,
    submitted: false,
    emailSent: false,
    serverMessage: null,
  });

  const buildItineraryGroups = () => {
    return GROUP2AFRICA_CONFIG.categories
      .map((cat) => ({
        category: cat,
        lines: calculation.activityLines.filter((l) => l.activity.categoryId === cat.id),
      }))
      .filter((g) => g.lines.length > 0);
  };

  const itineraryGroups = buildItineraryGroups();

  const buildPlainTextSummary = () => {
    const linesText = itineraryGroups
      .map(
        (g) =>
          `${g.category.title}:\n` +
          g.lines
            .map(
              (l) =>
                `  - ${l.activity.name}${l.ticketOptionLabel ? ` (${l.ticketOptionLabel})` : ''} — ${
                  l.customerPayable
                    ? `Customer-payable est. ${formatZar(l.customerPayableCost)}`
                    : l.group2AfricaCost > 0
                      ? formatZar(l.group2AfricaCost)
                      : l.statusLabel
                }`
            )
            .join('\n')
      )
      .join('\n\n');

    return [
      `GROUP2AFRICA QUOTATION ENQUIRY`,
      `Reference: ${reference}`,
      `Date Issued: ${createdAt}`,
      `Package: ${calculation.packageConfig.name} — ${calculation.packageConfig.tagline}`,
      `Customer: ${customer.fullName}`,
      `Email: ${customer.email}`,
      `Phone: ${customer.countryCode} ${customer.phone}`,
      `Travel Date: ${customer.travelDate}`,
      `Travellers: ${customer.adults} Adult(s), ${customer.children} Child(ren)`,
      `Collection Address: ${customer.collectionAddress}`,
      `Special Requests: ${customer.specialRequests || 'None'}`,
      '',
      'PROPOSED ITINERARY:',
      linesText || 'Custom flexible route (no specific activities pre-selected)',
      '',
      `Estimated Group2Africa Total: ${formatZar(calculation.group2AfricaTotalZar)} (Placeholder Rates)`,
      calculation.customerPayableExtrasZar > 0
        ? `Estimated Customer-Payable Venue Extras: ${formatZar(calculation.customerPayableExtrasZar)}`
        : '',
    ]
      .filter(Boolean)
      .join('\n');
  };

  const handleDownloadPdf = () => {
    generateQuotationPdf({
      reference,
      createdAt,
      customer,
      calculation,
    });
    onShowToast(`Downloaded Group2Africa-Quotation-${reference}.pdf`);
  };

  const handleSubmitQuotation = async () => {
    setSubmission({
      submitting: true,
      submitted: false,
      emailSent: false,
      serverMessage: null,
    });

    try {
      const response = await fetch('/api/quotations', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          reference,
          createdAt,
          packageId: calculation.packageConfig.id,
          packageName: `${calculation.packageConfig.name} — ${calculation.packageConfig.tagline}`,
          customer,
          itinerary: itineraryGroups.map((g) => ({
            categoryTitle: g.category.title,
            activities: g.lines.map((l) => ({
              name: l.activity.name,
              ticketOption: l.ticketOptionLabel,
              statusLabel: l.statusLabel,
              lineTotalZar: l.customerPayable ? l.customerPayableCost : l.group2AfricaCost,
            })),
          })),
          totals: {
            group2AfricaTotalZar: calculation.group2AfricaTotalZar,
            customerPayableExtrasZar: calculation.customerPayableExtrasZar,
            currency: GROUP2AFRICA_CONFIG.currency,
          },
        }),
      });

      const data = await response.json();
      setSubmission({
        submitting: false,
        submitted: true,
        emailSent: Boolean(data.emailSent),
        serverMessage:
          data.message ||
          'Enquiry logged. Automated email delivery is not configured yet.',
      });
      onShowToast(
        data.emailSent
          ? `Quotation ${reference} sent to Group2Africa.`
          : `Quotation ${reference} logged — see enquiry options below.`
      );
    } catch {
      setSubmission({
        submitting: false,
        submitted: true,
        emailSent: false,
        serverMessage:
          'Unable to reach the quotation email server. Use the PDF download, Copy Summary, or Email App enquiry option below.',
      });
      onShowToast('Could not reach email service — fallback enquiry options ready.');
    }
  };

  const handleCopySummary = async () => {
    try {
      await navigator.clipboard.writeText(buildPlainTextSummary());
      onShowToast('Quotation summary copied to clipboard.');
    } catch {
      onShowToast('Please download the PDF or use the Email App link.');
    }
  };

  const mailtoHref = `mailto:${encodeURIComponent(
    COMPANY_CONTACT.emailPlaceholder
  )}?subject=${encodeURIComponent(
    `Group2Africa Quotation Request ${reference} — ${customer.fullName}`
  )}&body=${encodeURIComponent(buildPlainTextSummary())}`;

  return (
    <div className="bg-surface-card rounded shadow-md border border-light-outline-variant/40 overflow-hidden">
      {/* Top Preview Brand Header */}
      <div className="bg-brand-navy text-surface-card px-gutter-lg py-gutter-lg flex flex-col sm:flex-row sm:items-center justify-between gap-gutter-md">
        <div>
          <div className="flex items-center gap-gutter-sm mb-gutter-xs">
            <span className="inline-flex items-center justify-center w-8 h-8 rounded-full bg-brand-orange text-light-on-primary">
              <span className="material-symbols-outlined text-lg" aria-hidden="true">
                explore
              </span>
            </span>
            <span className="font-headline text-headline-md tracking-tight">
              <span className="text-dark-secondary">Group2</span>
              <span className="text-surface-card">Africa</span>
            </span>
          </div>
          <p className="font-body text-body-sm text-surface-card/85">
            {COMPANY_CONTACT.slogan} · {COMPANY_CONTACT.location}
          </p>
        </div>

        <div className="sm:text-right">
          <p className="font-label text-label-sm text-dark-secondary">
            Quotation Preview
          </p>
          <p className="font-headline text-headline-sm text-surface-card tabular-nums">
            Ref: {reference}
          </p>
          <p className="font-body text-body-sm text-surface-card/80">
            Generated: {createdAt}
          </p>
        </div>
      </div>

      {/* Placeholder Rate Banner */}
      <div className="px-gutter-lg py-gutter-sm bg-light-surface-container-low border-b border-light-outline-variant/30 flex items-start gap-gutter-sm">
        <span
          className="material-symbols-outlined text-brand-blue text-lg shrink-0 mt-0.5"
          aria-hidden="true"
        >
          info
        </span>
        <p className="font-body text-body-sm text-text-heading">{PRICING_DISCLAIMER}</p>
      </div>

      <div className="p-gutter-lg flex flex-col gap-gutter-xl">
        {/* Customer Info & Selected Package Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-gutter-lg">
          <div className="p-gutter-md rounded-sm bg-surface-canvas border border-light-outline-variant/35">
            <h3 className="font-headline text-headline-sm text-text-heading mb-gutter-sm flex items-center gap-gutter-xs">
              <span
                className="material-symbols-outlined text-brand-orange text-lg"
                aria-hidden="true"
              >
                person
              </span>
              Customer Information
            </h3>
            <dl className="grid grid-cols-1 sm:grid-cols-2 gap-x-gutter-md gap-y-gutter-xs font-body text-body-sm">
              <div>
                <dt className="text-text-muted">Full Name</dt>
                <dd className="text-text-heading font-semibold">{customer.fullName}</dd>
              </div>
              <div>
                <dt className="text-text-muted">Email Address</dt>
                <dd className="text-text-heading font-semibold break-all">{customer.email}</dd>
              </div>
              <div>
                <dt className="text-text-muted">Contact Number</dt>
                <dd className="text-text-heading font-semibold tabular-nums">
                  {customer.countryCode} {customer.phone}
                </dd>
              </div>
              <div>
                <dt className="text-text-muted">Travel Date</dt>
                <dd className="text-text-heading font-semibold tabular-nums">
                  {customer.travelDate}
                </dd>
              </div>
              <div>
                <dt className="text-text-muted">Travellers</dt>
                <dd className="text-text-heading font-semibold tabular-nums">
                  {customer.adults} Adult(s), {customer.children} Child(ren)
                </dd>
              </div>
              <div>
                <dt className="text-text-muted">Collection Address</dt>
                <dd className="text-text-heading font-semibold">{customer.collectionAddress}</dd>
              </div>
              {customer.specialRequests.trim() && (
                <div className="sm:col-span-2 pt-1">
                  <dt className="text-text-muted">Special Requests</dt>
                  <dd className="text-text-heading">{customer.specialRequests}</dd>
                </div>
              )}
            </dl>
          </div>

          <div className="p-gutter-md rounded-sm bg-surface-canvas border border-light-outline-variant/35 flex flex-col justify-between">
            <div>
              <div className="flex items-center justify-between gap-gutter-sm mb-gutter-xs">
                <h3 className="font-headline text-headline-sm text-text-heading flex items-center gap-gutter-xs">
                  <span
                    className="material-symbols-outlined text-brand-orange text-lg"
                    aria-hidden="true"
                  >
                    workspace_premium
                  </span>
                  Selected Package: {calculation.packageConfig.name}
                </h3>
                <span className="font-label text-label-sm text-brand-blue">
                  {calculation.packageConfig.tagline}
                </span>
              </div>
              <p className="font-body text-body-sm text-text-muted mb-gutter-sm">
                {calculation.packageConfig.summary}
              </p>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-gutter-md pt-gutter-sm border-t border-light-outline-variant/30">
              <div>
                <p className="font-label text-label-sm text-text-heading mb-1">
                  Included Services
                </p>
                <ul className="space-y-1 font-body text-body-sm text-text-muted">
                  {calculation.includedServices.map((item) => (
                    <li key={item} className="flex items-start gap-1.5">
                      <span
                        className="material-symbols-outlined text-brand-orange text-sm mt-0.5 shrink-0"
                        style={{ fontVariationSettings: "'FILL' 1" }}
                        aria-hidden="true"
                      >
                        check_circle
                      </span>
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>
              <div>
                <p className="font-label text-label-sm text-text-heading mb-1">
                  Excluded / Customer-Payable
                </p>
                {calculation.excludedServices.length === 0 ? (
                  <p className="font-body text-body-sm text-text-muted">
                    No core exclusions beyond specialist optional add-ons.
                  </p>
                ) : (
                  <ul className="space-y-1 font-body text-body-sm text-text-muted">
                    {calculation.excludedServices.map((item) => (
                      <li key={item} className="flex items-start gap-1.5">
                        <span
                          className="material-symbols-outlined text-text-muted text-sm mt-0.5 shrink-0"
                          aria-hidden="true"
                        >
                          remove_circle_outline
                        </span>
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                )}
              </div>
            </div>
          </div>
        </div>

        {/* Proposed Itinerary by Tour Category */}
        <div>
          <h3 className="font-headline text-headline-md text-text-heading mb-gutter-sm">
            Proposed Itinerary &amp; Individual Costs
          </h3>

          {itineraryGroups.length === 0 ? (
            <div className="p-gutter-md rounded-sm bg-surface-canvas border border-light-outline-variant/35 font-body text-body-sm text-text-muted">
              No individual attractions selected — flexible private transport itinerary arranged directly with your driver on {customer.travelDate}.
            </div>
          ) : (
            <div className="flex flex-col gap-gutter-md">
              {itineraryGroups.map(({ category, lines }) => (
                <div
                  key={category.id}
                  className="rounded-sm border border-light-outline-variant/40 overflow-hidden"
                >
                  <div className="px-gutter-md py-gutter-sm bg-light-surface-container-low flex items-center justify-between">
                    <span className="font-headline text-headline-sm text-brand-navy flex items-center gap-gutter-xs">
                      <span className="material-symbols-outlined text-base" aria-hidden="true">
                        {category.icon}
                      </span>
                      {category.title}
                    </span>
                    <span className="font-body text-body-sm text-text-muted tabular-nums">
                      {lines.length} selected
                    </span>
                  </div>

                  <div className="divide-y divide-light-outline-variant/25">
                    {lines.map((line) => (
                      <div
                        key={line.activity.id}
                        className="px-gutter-md py-gutter-sm flex flex-col sm:flex-row sm:items-center justify-between gap-gutter-xs bg-surface-card"
                      >
                        <div>
                          <p className="font-label text-label-lg text-text-heading">
                            {line.activity.name}
                            {line.ticketOptionLabel ? (
                              <span className="text-brand-blue font-body text-body-sm">
                                {' '}
                                · {line.ticketOptionLabel}
                              </span>
                            ) : null}
                          </p>
                          <p className="font-body text-body-sm text-text-muted">
                            {line.statusLabel}
                            {line.activity.duration ? ` · ${line.activity.duration}` : ''}
                          </p>
                        </div>

                        <div className="sm:text-right shrink-0">
                          {line.customerPayable ? (
                            <span className="font-label text-label-sm text-text-muted tabular-nums">
                              Venue Est: {formatZar(line.customerPayableCost)} (Customer-paid)
                            </span>
                          ) : line.group2AfricaCost > 0 ? (
                            <span className="font-headline text-headline-sm text-text-heading tabular-nums">
                              {formatZar(line.group2AfricaCost)}
                            </span>
                          ) : (
                            <span className="font-label text-label-sm text-brand-orange tabular-nums">
                              Included (R 0.00)
                            </span>
                          )}
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>

        {/* Cost Summary & Totals */}
        <div className="p-gutter-md rounded-sm bg-surface-canvas border border-light-outline-variant/40">
          <h3 className="font-headline text-headline-sm text-text-heading mb-gutter-sm">
            Estimated Quotation Breakdown (ZAR)
          </h3>

          <div className="space-y-2 font-body text-body-sm border-b border-light-outline-variant/40 pb-gutter-sm">
            <div className="flex items-center justify-between gap-gutter-md">
              <span className="text-text-muted">Private Transport &amp; Service Charge</span>
              <span className="font-label text-text-heading tabular-nums">
                {formatZar(calculation.transportServiceCharge)}
              </span>
            </div>
            <div className="flex items-center justify-between gap-gutter-md">
              <span className="text-text-muted">
                {calculation.packageConfig.name} Package Fee ({calculation.adults} Adult
                {calculation.adults > 1 ? 's' : ''}
                {calculation.children > 0
                  ? `, ${calculation.children} Child${calculation.children > 1 ? 'ren' : ''}`
                  : ''}
                )
              </span>
              <span className="font-label text-text-heading tabular-nums">
                {formatZar(calculation.packageCost)}
              </span>
            </div>
            <div className="flex items-center justify-between gap-gutter-md">
              <span className="text-text-muted">Standard Entrance Tickets</span>
              <span className="font-label text-text-heading tabular-nums">
                {calculation.packageConfig.id === 'bronze'
                  ? 'Excluded (Customer-payable)'
                  : calculation.packageConfig.id === 'gold'
                    ? 'Included in Gold (R 0.00)'
                    : formatZar(calculation.entranceTicketsTotal)}
              </span>
            </div>
            <div className="flex items-center justify-between gap-gutter-md">
              <span className="text-text-muted">Premium / Fast Track Upgrades</span>
              <span className="font-label text-text-heading tabular-nums">
                {calculation.packageConfig.id === 'bronze'
                  ? 'Excluded (Customer-payable)'
                  : calculation.packageConfig.id === 'gold'
                    ? 'Included where available (R 0.00)'
                    : formatZar(calculation.premiumUpgradesTotal)}
              </span>
            </div>
            <div className="flex items-center justify-between gap-gutter-md">
              <span className="text-text-muted">Optional &amp; Specialist Experiences</span>
              <span className="font-label text-text-heading tabular-nums">
                {calculation.packageConfig.id === 'bronze'
                  ? 'Excluded (Customer-payable)'
                  : formatZar(calculation.optionalActivitiesTotal)}
              </span>
            </div>
            <div className="flex items-center justify-between gap-gutter-md">
              <span className="text-text-muted">Lunch &amp; Bottled Water</span>
              <span className="font-label text-text-heading tabular-nums">
                {calculation.packageConfig.id === 'gold'
                  ? 'Included in Gold (R 0.00)'
                  : calculation.packageConfig.id === 'silver'
                    ? calculation.lunchIncluded
                      ? `Water Included · Lunch ${formatZar(calculation.lunchCost)}`
                      : 'Water Included · Lunch Excluded'
                    : 'Excluded (Customer-payable)'}
              </span>
            </div>
          </div>

          <div className="pt-gutter-sm flex flex-col sm:flex-row sm:items-center justify-between gap-gutter-xs">
            <div>
              <p className="font-headline text-headline-md text-brand-navy">
                Total Estimated Quotation
              </p>
              <p className="font-body text-body-sm text-text-muted">
                Payable to Group2Africa (based on configurable placeholder rates)
              </p>
            </div>
            <p className="font-display text-headline-lg text-brand-orange tabular-nums">
              {formatZar(calculation.group2AfricaTotalZar)}
            </p>
          </div>

          {calculation.customerPayableExtrasZar > 0 && (
            <div className="mt-gutter-sm pt-gutter-sm border-t border-light-outline-variant/30 flex flex-col sm:flex-row sm:items-center justify-between gap-gutter-xs">
              <div>
                <p className="font-label text-label-lg text-text-heading">
                  Estimated Customer-Payable Venue Extras
                </p>
                <p className="font-body text-body-sm text-text-muted">
                  Excluded from the Group2Africa total above; paid directly at attraction ticket offices.
                </p>
              </div>
              <p className="font-headline text-headline-sm text-text-heading tabular-nums">
                {formatZar(calculation.customerPayableExtrasZar)}
              </p>
            </div>
          )}
        </div>

        {/* Terms & Conditions */}
        <div className="text-body-sm font-body text-text-muted border-t border-light-outline-variant/30 pt-gutter-md">
          <p className="font-label text-label-sm text-text-heading mb-1">
            Terms and Conditions
          </p>
          <ul className="list-disc pl-5 space-y-1">
            <li>
              All displayed rates are configurable placeholder figures pending formal confirmation by Group2Africa.
            </li>
            <li>
              Weather-sensitive attractions (Table Mountain Cableway, Robben Island ferries, Seal Island boat trips, Chapman&apos;s Peak Drive, and Tandem Paragliding) depend on operating conditions on the day of travel.
            </li>
            <li>
              Safari and wildlife excursions take place in natural habitats; wildlife sightings are natural and cannot be guaranteed.
            </li>
          </ul>
        </div>

        {/* Submission Feedback Banner (Honest status — never falsely claims email delivered) */}
        {submission.submitted && submission.serverMessage && (
          <div
            role="status"
            className={`p-gutter-md rounded-sm border ${
              submission.emailSent
                ? 'bg-light-surface-container-low border-brand-blue/40'
                : 'bg-surface-canvas border-brand-orange/50'
            }`}
          >
            <div className="flex items-start gap-gutter-sm">
              <span
                className={`material-symbols-outlined text-xl shrink-0 mt-0.5 ${
                  submission.emailSent ? 'text-brand-blue' : 'text-brand-orange'
                }`}
                aria-hidden="true"
              >
                {submission.emailSent ? 'mark_email_read' : 'forward_to_inbox'}
              </span>
              <div className="flex-1">
                <p className="font-label text-label-lg text-text-heading mb-1">
                  {submission.emailSent
                    ? 'Quotation Request Sent'
                    : 'Quotation Logged — Manual Enquiry Fallback Available'}
                </p>
                <p className="font-body text-body-sm text-text-muted mb-gutter-sm">
                  {submission.serverMessage}
                </p>
                {!submission.emailSent && (
                  <div className="flex flex-wrap gap-gutter-sm">
                    <a
                      href={mailtoHref}
                      className="inline-flex items-center gap-1.5 px-gutter-md py-2 rounded-sm bg-brand-navy text-light-on-primary font-label text-label-sm hover:bg-light-primary transition-colors duration-state-change"
                    >
                      <span className="material-symbols-outlined text-base" aria-hidden="true">
                        mail
                      </span>
                      Open in Email App
                    </a>
                    <button
                      type="button"
                      onClick={handleCopySummary}
                      className="inline-flex items-center gap-1.5 px-gutter-md py-2 rounded-sm border border-light-outline-variant bg-surface-card text-text-heading font-label text-label-sm hover:bg-light-surface-container transition-colors duration-state-change"
                    >
                      <span className="material-symbols-outlined text-base" aria-hidden="true">
                        content_copy
                      </span>
                      Copy Quotation Summary
                    </button>
                  </div>
                )}
              </div>
            </div>
          </div>
        )}

        {/* Preview Action Buttons */}
        <div className="flex flex-col sm:flex-row items-stretch sm:items-center justify-between gap-gutter-sm pt-gutter-sm border-t border-light-outline-variant/30">
          <button
            type="button"
            onClick={onBackToEdit}
            className="inline-flex items-center justify-center gap-gutter-xs px-gutter-lg py-2.5 rounded-sm border border-light-outline-variant bg-surface-card text-text-heading font-label text-label-sm hover:bg-light-surface-container transition-colors duration-state-change"
          >
            <span className="material-symbols-outlined text-base" aria-hidden="true">
              arrow_back
            </span>
            Back to Edit Selections
          </button>

          <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-gutter-sm">
            <button
              type="button"
              onClick={handleDownloadPdf}
              className="inline-flex items-center justify-center gap-gutter-xs px-gutter-lg py-2.5 rounded-sm bg-brand-blue text-light-on-primary font-label text-label-sm hover:bg-light-primary transition-colors duration-state-change shadow-sm"
            >
              <span className="material-symbols-outlined text-base" aria-hidden="true">
                picture_as_pdf
              </span>
              Download PDF Quotation
            </button>

            <button
              type="button"
              disabled={submission.submitting}
              onClick={handleSubmitQuotation}
              className="inline-flex items-center justify-center gap-gutter-xs px-gutter-lg py-2.5 rounded-sm bg-brand-orange text-light-on-primary font-label text-label-sm hover:bg-light-secondary transition-colors duration-state-change shadow-sm disabled:opacity-60"
            >
              <span className="material-symbols-outlined text-base" aria-hidden="true">
                send
              </span>
              {submission.submitting ? 'Submitting...' : 'Send Quotation Request'}
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
