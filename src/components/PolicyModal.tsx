import React from 'react';
import { COMPANY_CONTACT } from '../config/pricingConfig';

export type PolicyTopic = 'terms' | 'privacy' | 'cancellation' | 'booking' | null;

const POLICY_CONTENT: Record<
  Exclude<PolicyTopic, null>,
  { title: string; paragraphs: string[] }
> = {
  terms: {
    title: 'Terms and Conditions',
    paragraphs: [
      'Quotations generated through the Group2Africa package builder are provisional estimates based on configurable placeholder rates until confirmed in writing by our Cape Town reservations team.',
      'All outdoor, marine, aerial, and mountain activities—including Table Mountain Aerial Cableway, Robben Island ferries, Seal Island cruises, and Tandem Paragliding—are subject to prevailing weather and operator safety conditions.',
      'Safari and reserve excursions take place in natural environments; while experienced guides maximise viewing opportunities, wildlife sightings are natural and cannot be guaranteed.',
    ],
  },
  privacy: {
    title: 'Privacy Policy',
    paragraphs: [
      'Group2Africa collects your contact details, travel dates, collection address, and itinerary preferences solely to prepare your personalised Cape Town quotation and coordinate your requested tour services.',
      'Your information is never sold to unrelated third parties and is shared with vetted activity or reserve partners only when required to confirm your requested bookings.',
    ],
  },
  cancellation: {
    title: 'Cancellation Policy',
    paragraphs: [
      'Confirmed bookings may be rescheduled or cancelled in accordance with the specific supplier terms applicable to Robben Island, Franschhoek Wine Tram, Table Mountain Cableway, and private game reserves.',
      'Where weather forces the closure of a third-party attraction on the day of travel, Group2Africa will assist with alternative stops or itinerary adjustments suited to your schedule.',
    ],
  },
  booking: {
    title: 'Booking Information',
    paragraphs: [
      'After submitting a quotation enquiry or downloading your PDF summary, a Group2Africa coordinator reviews availability, confirms current commercial rates, and sends a final itinerary confirmation.',
      `For direct assistance, contact ${COMPANY_CONTACT.emailPlaceholder} or ${COMPANY_CONTACT.phonePlaceholder} (placeholder details until official channels are configured).`,
    ],
  },
};

export function PolicyModal({
  topic,
  onClose,
}: {
  topic: PolicyTopic;
  onClose: () => void;
}) {
  if (!topic) return null;
  const content = POLICY_CONTENT[topic];

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="policy-modal-title"
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
      className="fixed inset-0 z-50 bg-dark-surface/65 flex items-center justify-center p-gutter-md"
    >
      <div className="bg-surface-card rounded shadow-xl max-w-lg w-full p-gutter-lg relative border border-light-outline-variant/40">
        <button
          type="button"
          aria-label="Close policy dialog"
          onClick={onClose}
          className="absolute top-3 right-3 w-8 h-8 rounded-full text-text-muted hover:text-text-heading flex items-center justify-center"
        >
          <span className="material-symbols-outlined" aria-hidden="true">
            close
          </span>
        </button>

        <h3
          id="policy-modal-title"
          className="font-headline text-headline-md text-text-heading mb-gutter-sm pr-8"
        >
          {content.title}
        </h3>

        <div className="flex flex-col gap-gutter-sm font-body text-body-md text-text-muted">
          {content.paragraphs.map((p, idx) => (
            <p key={idx}>{p}</p>
          ))}
        </div>

        <div className="mt-gutter-lg flex justify-end">
          <button
            type="button"
            onClick={onClose}
            className="px-gutter-lg py-2 rounded-sm bg-brand-navy text-light-on-primary font-label text-label-sm hover:bg-light-primary transition-colors duration-state-change"
          >
            Close
          </button>
        </div>
      </div>
    </div>
  );
}
