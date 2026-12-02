import React, { useState } from 'react';
import {
  ActivityConfig,
  CategoryId,
  GROUP2AFRICA_CONFIG,
  PRICING_DISCLAIMER,
  PackageId,
  QuotationCalculation,
  formatZar,
} from '../config/pricingConfig';
import { CustomerDetails } from '../utils/pdfGenerator';
import { QuotationPreview } from './QuotationPreview';

const COUNTRY_CODES = [
  { code: '+27', label: '+27 (South Africa)' },
  { code: '+44', label: '+44 (United Kingdom)' },
  { code: '+1', label: '+1 (USA / Canada)' },
  { code: '+49', label: '+49 (Germany)' },
  { code: '+31', label: '+31 (Netherlands)' },
  { code: '+33', label: '+33 (France)' },
  { code: '+61', label: '+61 (Australia)' },
  { code: '+971', label: '+971 (UAE)' },
];

interface PackageBuilderProps {
  packageId: PackageId;
  onSelectPackage: (pkg: PackageId) => void;
  selectedActivityIds: string[];
  onToggleActivity: (activityId: string) => void;
  expandedCategories: Record<CategoryId, boolean>;
  onToggleCategoryExpand: (catId: CategoryId) => void;
  tableMountainOption: 'standard' | 'fast-track';
  onChangeTableMountainOption: (opt: 'standard' | 'fast-track') => void;
  includeSilverLunch: boolean;
  onToggleSilverLunch: (val: boolean) => void;
  customer: CustomerDetails;
  onUpdateCustomer: (patch: Partial<CustomerDetails>) => void;
  calculation: QuotationCalculation;
  onResetAll: () => void;
  viewMode: 'builder' | 'preview';
  onChangeViewMode: (mode: 'builder' | 'preview') => void;
  quotationRef: string;
  quotationDate: string;
  onRegenerateReference: () => void;
  onShowToast: (msg: string) => void;
}

export function PackageBuilder({
  packageId,
  onSelectPackage,
  selectedActivityIds,
  onToggleActivity,
  expandedCategories,
  onToggleCategoryExpand,
  tableMountainOption,
  onChangeTableMountainOption,
  includeSilverLunch,
  onToggleSilverLunch,
  customer,
  onUpdateCustomer,
  calculation,
  onResetAll,
  viewMode,
  onChangeViewMode,
  quotationRef,
  quotationDate,
  onRegenerateReference,
  onShowToast,
}: PackageBuilderProps) {
  const [showComparison, setShowComparison] = useState(false);
  const [formErrors, setFormErrors] = useState<string[]>([]);

  const selectedSet = new Set(selectedActivityIds);
  const packageOrder: PackageId[] = ['gold', 'silver', 'bronze'];

  const getActivityDynamicLabel = (act: ActivityConfig): { text: string; tone: 'included' | 'paid' | 'venue' } => {
    const isTableMountain = act.id === 'table-mountain';
    const baseCost =
      customer.adults * act.adultPrice + customer.children * act.childPrice;
    const fastTrackCost =
      isTableMountain && tableMountainOption === 'fast-track'
        ? customer.adults * (act.fastTrackSupplementAdult ?? 0) +
          customer.children * (act.fastTrackSupplementChild ?? 0)
        : 0;
    const combinedCost = baseCost + fastTrackCost;

    if (act.pricingType === 'free_sightseeing') {
      return { text: 'Scenic / Public Stop', tone: 'included' };
    }

    if (packageId === 'gold') {
      if (act.pricingType === 'standard_entrance' || act.pricingType === 'premium_experience') {
        return {
          text:
            isTableMountain && tableMountainOption === 'fast-track'
              ? 'Fast Track Included in Gold'
              : 'Included in Gold',
          tone: 'included',
        };
      }
      return {
        text: `Specialist Add-On: ${formatZar(combinedCost)}`,
        tone: 'paid',
      };
    }

    if (packageId === 'silver') {
      if (act.pricingType === 'standard_entrance') {
        if (isTableMountain && tableMountainOption === 'fast-track') {
          return {
            text: `Std ${formatZar(baseCost)} + Fast Track ${formatZar(fastTrackCost)}`,
            tone: 'paid',
          };
        }
        return {
          text: `Standard Entrance: ${formatZar(baseCost)}`,
          tone: 'included',
        };
      }
      return {
        text: `Optional Extra: ${formatZar(combinedCost)}`,
        tone: 'paid',
      };
    }

    // Bronze
    return {
      text: `Customer-Paid at Venue (~${formatZar(combinedCost)})`,
      tone: 'venue',
    };
  };

  const validateAndOpenPreview = () => {
    const missing: string[] = [];
    if (!customer.fullName.trim()) missing.push('Full name');
    if (!customer.email.trim() || !customer.email.includes('@')) missing.push('Valid email address');
    if (!customer.phone.trim()) missing.push('Contact number');
    if (!customer.travelDate.trim()) missing.push('Travel date');
    if (!customer.collectionAddress.trim()) missing.push('Hotel or collection address');

    if (missing.length > 0) {
      setFormErrors(missing);
      onShowToast('Please complete: ' + missing.join(', '));
      const formEl = document.getElementById('customer-details-form');
      if (formEl) formEl.scrollIntoView({ behavior: 'smooth', block: 'center' });
      return;
    }

    setFormErrors([]);
    onRegenerateReference();
    onChangeViewMode('preview');
    const sec = document.getElementById('popular-tours');
    if (sec) sec.scrollIntoView({ behavior: 'smooth' });
  };

  const currentStep =
    viewMode === 'preview'
      ? 4
      : customer.fullName.trim() && customer.email.trim() && customer.travelDate.trim()
        ? 3
        : selectedActivityIds.length > 0
          ? 2
          : 1;

  return (
    <section
      id="popular-tours"
      className="py-section px-gutter-md md:px-gutter-lg bg-light-surface-container-low/60 border-y border-light-outline-variant/25"
    >
      <div className="max-w-6xl mx-auto">
        {/* Header Row */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-gutter-md mb-gutter-lg">
          <div>
            <p
              className="font-script text-script-md text-brand-orange mb-gutter-xs"
              data-design-text-token="script-md"
            >
              Our Packages &amp; Quotation Builder
            </p>
            <h2
              className="font-headline text-headline-lg text-text-heading mb-gutter-xs"
              data-design-text-token="headline-lg"
            >
              Build Your Cape Town Experience
            </h2>
            <p
              className="font-body text-body-md text-text-muted max-w-2xl text-pretty"
              data-design-text-token="body-md"
            >
              Choose your package level, combine multiple Cape Town tour categories and activities, and review your estimated ZAR quotation.
            </p>
          </div>

          <div className="flex items-center gap-gutter-sm self-start md:self-auto">
            {viewMode === 'preview' && (
              <button
                type="button"
                onClick={() => onChangeViewMode('builder')}
                className="inline-flex items-center gap-1.5 px-gutter-md py-2.5 rounded-sm border border-light-outline-variant bg-surface-card text-text-heading font-label text-label-sm hover:bg-light-surface-container transition-colors duration-state-change"
              >
                <span className="material-symbols-outlined text-base" aria-hidden="true">
                  edit
                </span>
                Edit Selections
              </button>
            )}
            <button
              type="button"
              onClick={onResetAll}
              className="inline-flex items-center gap-1.5 px-gutter-md py-2.5 rounded-sm border border-light-outline-variant bg-surface-card text-text-heading font-label text-label-sm hover:bg-light-surface-container transition-colors duration-state-change"
            >
              <span className="material-symbols-outlined text-base" aria-hidden="true">
                restart_alt
              </span>
              Reset Selection
            </button>
          </div>
        </div>

        {/* Progress Indicator */}
        <div
          aria-label="Quotation Progress"
          className="mb-gutter-lg bg-surface-card rounded-sm border border-light-outline-variant/35 p-gutter-sm md:p-gutter-md grid grid-cols-2 lg:grid-cols-4 gap-gutter-sm"
        >
          {[
            { step: 1, label: '1. Select Package', target: 'step-package' },
            { step: 2, label: '2. Choose Activities', target: 'step-categories' },
            { step: 3, label: '3. Traveller Details', target: 'customer-details-form' },
            { step: 4, label: '4. Quotation Preview', target: 'preview' },
          ].map((item) => {
            const isActive = currentStep === item.step;
            const isCompleted = currentStep > item.step;
            return (
              <button
                key={item.step}
                type="button"
                onClick={() => {
                  if (item.target === 'preview') {
                    validateAndOpenPreview();
                  } else {
                    if (viewMode === 'preview') onChangeViewMode('builder');
                    window.setTimeout(() => {
                      const el = document.getElementById(item.target);
                      if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' });
                    }, 40);
                  }
                }}
                className={`flex items-center gap-gutter-xs px-gutter-sm py-2 rounded-sm text-left font-label text-label-sm transition-colors duration-state-change ${
                  isActive
                    ? 'bg-brand-navy text-light-on-primary'
                    : isCompleted
                      ? 'bg-light-surface-container-low text-brand-navy'
                      : 'text-text-muted hover:bg-surface-canvas'
                }`}
              >
                <span
                  className="material-symbols-outlined text-base shrink-0"
                  style={{ fontVariationSettings: isCompleted ? "'FILL' 1" : "'FILL' 0" }}
                  aria-hidden="true"
                >
                  {isCompleted ? 'check_circle' : 'radio_button_checked'}
                </span>
                <span className="truncate">{item.label}</span>
              </button>
            );
          })}
        </div>

        {/* Configurable Placeholder Rate Notice */}
        <div className="mb-gutter-lg px-gutter-md py-gutter-sm rounded-sm bg-surface-card border border-light-outline-variant/40 flex items-start gap-gutter-sm">
          <span
            className="material-symbols-outlined text-brand-orange text-lg shrink-0 mt-0.5"
            aria-hidden="true"
          >
            receipt_long
          </span>
          <p className="font-body text-body-sm text-text-muted">{PRICING_DISCLAIMER}</p>
        </div>

        {viewMode === 'preview' ? (
          <QuotationPreview
            reference={quotationRef}
            createdAt={quotationDate}
            customer={customer}
            calculation={calculation}
            onBackToEdit={() => onChangeViewMode('builder')}
            onShowToast={onShowToast}
          />
        ) : (
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-gutter-lg items-start">
            {/* LEFT 8 COLS: PACKAGE TIERS + CATEGORIES + CUSTOMER DETAILS */}
            <div className="lg:col-span-8 flex flex-col gap-gutter-xl">
              {/* STEP A: SELECT A PACKAGE */}
              <div id="step-package">
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-gutter-sm mb-gutter-md">
                  <div>
                    <h3 className="font-headline text-headline-md text-text-heading">
                      Step 1: Select a Package Level
                    </h3>
                    <p className="font-body text-body-sm text-text-muted">
                      Review what is included in Gold, Silver, and Bronze before making your selection.
                    </p>
                  </div>
                  <button
                    type="button"
                    onClick={() => setShowComparison((prev) => !prev)}
                    className="self-start sm:self-auto inline-flex items-center gap-1 px-gutter-md py-1.5 rounded-sm border border-light-outline-variant bg-surface-card font-label text-label-sm text-brand-blue hover:bg-light-surface-container transition-colors duration-state-change"
                  >
                    <span className="material-symbols-outlined text-base" aria-hidden="true">
                      compare_arrows
                    </span>
                    {showComparison ? 'Hide Package Comparison' : 'Compare Packages'}
                  </button>
                </div>

                {/* Package Comparison Matrix */}
                {showComparison && (
                  <div className="mb-gutter-md bg-surface-card rounded shadow-sm border border-light-outline-variant/40 overflow-x-auto">
                    <table className="w-full text-left border-collapse font-body text-body-sm">
                      <thead>
                        <tr className="bg-brand-navy text-surface-card font-label text-label-sm">
                          <th className="p-gutter-sm">Feature / Inclusion</th>
                          <th className="p-gutter-sm">GOLD</th>
                          <th className="p-gutter-sm">SILVER</th>
                          <th className="p-gutter-sm">BRONZE</th>
                        </tr>
                      </thead>
                      <tbody className="divide-y divide-light-outline-variant/30">
                        <tr>
                          <td className="p-gutter-sm text-text-heading">Private transport &amp; collection</td>
                          <td className="p-gutter-sm text-brand-orange font-label">Included</td>
                          <td className="p-gutter-sm text-brand-orange font-label">Included</td>
                          <td className="p-gutter-sm text-brand-orange font-label">Included</td>
                        </tr>
                        <tr>
                          <td className="p-gutter-sm text-text-heading">Water during the tour</td>
                          <td className="p-gutter-sm text-brand-orange font-label">Included</td>
                          <td className="p-gutter-sm text-brand-orange font-label">Included</td>
                          <td className="p-gutter-sm text-text-muted">Excluded</td>
                        </tr>
                        <tr>
                          <td className="p-gutter-sm text-text-heading">Standard entrance fees</td>
                          <td className="p-gutter-sm text-brand-orange font-label">Included</td>
                          <td className="p-gutter-sm text-brand-orange font-label">Included</td>
                          <td className="p-gutter-sm text-text-muted">Customer-payable</td>
                        </tr>
                        <tr>
                          <td className="p-gutter-sm text-text-heading">Fast Track admission (where available)</td>
                          <td className="p-gutter-sm text-brand-orange font-label">Included</td>
                          <td className="p-gutter-sm text-text-muted">Charged separately</td>
                          <td className="p-gutter-sm text-text-muted">Customer-payable</td>
                        </tr>
                        <tr>
                          <td className="p-gutter-sm text-text-heading">Lunch</td>
                          <td className="p-gutter-sm text-brand-orange font-label">Included</td>
                          <td className="p-gutter-sm text-text-muted">Excluded (Optional add-on)</td>
                          <td className="p-gutter-sm text-text-muted">Excluded</td>
                        </tr>
                        <tr>
                          <td className="p-gutter-sm text-text-heading">Curated premium experiences</td>
                          <td className="p-gutter-sm text-brand-orange font-label">Included (per package)</td>
                          <td className="p-gutter-sm text-text-muted">Charged separately</td>
                          <td className="p-gutter-sm text-text-muted">Customer-payable</td>
                        </tr>
                      </tbody>
                    </table>
                  </div>
                )}

                {/* 3 Selectable Package Cards */}
                <div className="grid grid-cols-1 md:grid-cols-3 gap-gutter-md items-stretch">
                  {packageOrder.map((id) => {
                    const pkg = GROUP2AFRICA_CONFIG.packages[id];
                    const selected = packageId === id;
                    return (
                      <button
                        key={id}
                        type="button"
                        onClick={() => onSelectPackage(id)}
                        aria-pressed={selected}
                        className={`text-left p-gutter-md rounded transition-all duration-state-change flex flex-col justify-between border ${
                          selected
                            ? 'bg-surface-card border-brand-orange ring-2 ring-brand-orange shadow-md'
                            : 'bg-surface-card border-light-outline-variant/40 hover:border-brand-blue shadow-sm'
                        }`}
                      >
                        <div>
                          <div className="flex items-center justify-between gap-gutter-xs mb-gutter-xs">
                            <span className="font-headline text-headline-md text-text-heading">
                              {pkg.name}
                            </span>
                            <span
                              className={`px-2 py-0.5 rounded-sm font-label text-label-sm ${
                                selected
                                  ? 'bg-brand-orange text-light-on-primary'
                                  : 'bg-light-surface-container text-brand-navy'
                              }`}
                            >
                              {selected ? 'Selected' : pkg.badgeText}
                            </span>
                          </div>
                          <p className="font-label text-label-sm text-brand-blue mb-gutter-xs">
                            {pkg.tagline}
                          </p>
                          <p className="font-body text-body-sm text-text-muted mb-gutter-sm">
                            {pkg.summary}
                          </p>
                          <ul className="space-y-1.5 mb-gutter-md">
                            {pkg.highlights.map((h) => (
                              <li
                                key={h.label}
                                className="flex items-start gap-1.5 font-body text-body-sm text-text-heading"
                              >
                                <span
                                  className={`material-symbols-outlined text-base shrink-0 mt-0.5 ${
                                    h.included ? 'text-brand-orange' : 'text-text-muted'
                                  }`}
                                  style={{
                                    fontVariationSettings: h.included ? "'FILL' 1" : "'FILL' 0",
                                  }}
                                  aria-hidden="true"
                                >
                                  {h.included ? 'check_circle' : 'cancel'}
                                </span>
                                <span className={h.included ? '' : 'text-text-muted'}>
                                  {h.label}
                                </span>
                              </li>
                            ))}
                          </ul>
                        </div>

                        <div className="pt-gutter-sm border-t border-light-outline-variant/30 flex items-baseline justify-between">
                          <span className="font-body text-body-sm text-text-muted">
                            Package fee / adult
                          </span>
                          <span className="font-headline text-headline-sm text-text-heading tabular-nums">
                            {pkg.packageFeeAdult === 0
                              ? 'Transport Only'
                              : formatZar(pkg.packageFeeAdult)}
                          </span>
                        </div>
                      </button>
                    );
                  })}
                </div>

                {/* Optional Lunch toggle when Silver is selected */}
                {packageId === 'silver' && (
                  <div className="mt-gutter-md p-gutter-md rounded-sm bg-surface-card border border-light-outline-variant/40 flex flex-col sm:flex-row sm:items-center justify-between gap-gutter-sm">
                    <div>
                      <p className="font-label text-label-lg text-text-heading">
                        Silver Package Lunch Option
                      </p>
                      <p className="font-body text-body-sm text-text-muted">
                        Lunch is excluded on Silver by default. You may add an estimated lunch allowance ({formatZar(GROUP2AFRICA_CONFIG.optionalLunchAdult)}/adult, {formatZar(GROUP2AFRICA_CONFIG.optionalLunchChild)}/child placeholder) if desired.
                      </p>
                    </div>
                    <label className="inline-flex items-center gap-2 cursor-pointer shrink-0 font-label text-label-sm text-text-heading">
                      <input
                        type="checkbox"
                        checked={includeSilverLunch}
                        onChange={(e) => onToggleSilverLunch(e.target.checked)}
                        className="rounded-sm border-light-outline-variant text-brand-orange focus:ring-brand-orange"
                      />
                      Include Lunch Add-On
                    </label>
                  </div>
                )}
              </div>

              {/* STEP B: FOUR PRIMARY TOUR CATEGORIES */}
              <div id="step-categories" className="flex flex-col gap-gutter-md">
                <div>
                  <h3 className="font-headline text-headline-md text-text-heading">
                    Step 2: Choose Tour Categories &amp; Activities
                  </h3>
                  <p className="font-body text-body-sm text-text-muted">
                    Select activities across one or multiple Cape Town categories. Expand any category below to customise your itinerary.
                  </p>
                </div>

                {GROUP2AFRICA_CONFIG.categories.map((cat) => {
                  const isExpanded = expandedCategories[cat.id];
                  const selectedInCat = cat.activities.filter((a) => selectedSet.has(a.id)).length;

                  return (
                    <div
                      key={cat.id}
                      id={`category-${cat.id}`}
                      className="bg-surface-card rounded shadow-sm border border-light-outline-variant/40 overflow-hidden"
                    >
                      <button
                        type="button"
                        aria-expanded={isExpanded}
                        onClick={() => onToggleCategoryExpand(cat.id)}
                        className="w-full px-gutter-md py-gutter-md flex items-center justify-between gap-gutter-md text-left hover:bg-light-surface-container-low/50 transition-colors duration-state-change"
                      >
                        <div className="flex items-start gap-gutter-sm min-w-0">
                          <span className="inline-flex items-center justify-center w-10 h-10 rounded-sm bg-light-surface-container text-brand-navy shrink-0">
                            <span className="material-symbols-outlined text-xl" aria-hidden="true">
                              {cat.icon}
                            </span>
                          </span>
                          <div className="min-w-0">
                            <div className="flex flex-wrap items-center gap-gutter-sm">
                              <h4 className="font-headline text-headline-sm text-text-heading">
                                {cat.title}
                              </h4>
                              <span className="font-label text-label-sm text-brand-orange tabular-nums">
                                {selectedInCat > 0
                                  ? `${selectedInCat} selected`
                                  : `${cat.activities.length} activities`}
                              </span>
                            </div>
                            <p className="font-body text-body-sm text-text-muted">
                              {cat.subtitle}
                            </p>
                          </div>
                        </div>

                        <span
                          className="material-symbols-outlined text-text-muted shrink-0 transition-transform duration-state-change"
                          style={{ transform: isExpanded ? 'rotate(180deg)' : 'rotate(0deg)' }}
                          aria-hidden="true"
                        >
                          expand_more
                        </span>
                      </button>

                      {isExpanded && (
                        <div className="px-gutter-md pb-gutter-md pt-gutter-sm border-t border-light-outline-variant/30">
                          {cat.id === 'safari' && (
                            <div className="mb-gutter-sm p-gutter-sm rounded-sm bg-light-surface-container-low border border-light-outline-variant/40 font-body text-body-sm text-text-heading flex items-start gap-gutter-xs">
                              <span
                                className="material-symbols-outlined text-brand-orange text-base shrink-0 mt-0.5"
                                aria-hidden="true"
                              >
                                info
                              </span>
                              <span>
                                All wildlife experiences operate in natural habitats. Duration, availability notes, and age restrictions are shown below. Wildlife sightings are natural and cannot be guaranteed.
                              </span>
                            </div>
                          )}

                          <div className="grid grid-cols-1 md:grid-cols-2 gap-gutter-sm">
                            {cat.activities.map((act) => {
                              const isChecked = selectedSet.has(act.id);
                              const dynamicLabel = getActivityDynamicLabel(act);

                              return (
                                <div
                                  key={act.id}
                                  className={`rounded-sm border p-gutter-sm transition-colors duration-state-change ${
                                    isChecked
                                      ? 'border-brand-orange bg-light-surface-container-low/45'
                                      : 'border-light-outline-variant/40 bg-surface-card hover:border-brand-blue/60'
                                  }`}
                                >
                                  <label className="flex items-start gap-gutter-sm cursor-pointer">
                                    <input
                                      type="checkbox"
                                      checked={isChecked}
                                      onChange={() => onToggleActivity(act.id)}
                                      className="mt-1 rounded-sm border-light-outline-variant text-brand-orange focus:ring-brand-orange"
                                    />
                                    <div className="flex-1 min-w-0">
                                      <div className="flex items-start justify-between gap-2">
                                        <span className="font-label text-label-lg text-text-heading">
                                          {act.name}
                                        </span>
                                      </div>
                                      <p className="font-body text-body-sm text-text-muted mt-0.5">
                                        {act.description}
                                      </p>

                                      <div className="mt-1.5 flex flex-wrap items-center gap-x-3 gap-y-1 font-body text-body-sm">
                                        <span
                                          className={`font-label text-label-sm tabular-nums ${
                                            dynamicLabel.tone === 'included'
                                              ? 'text-brand-orange'
                                              : dynamicLabel.tone === 'venue'
                                                ? 'text-text-muted'
                                                : 'text-brand-blue'
                                          }`}
                                        >
                                          {dynamicLabel.text}
                                        </span>
                                        {act.duration && (
                                          <span className="text-text-muted">
                                            Duration: {act.duration}
                                          </span>
                                        )}
                                      </div>

                                      {(act.availabilityNote || act.ageRestriction) && (
                                        <div className="mt-1 font-body text-body-sm text-text-muted space-y-0.5">
                                          {act.availabilityNote && <p>{act.availabilityNote}</p>}
                                          {act.ageRestriction && (
                                            <p className="text-brand-navy font-label text-label-sm">
                                              Age / Safety: {act.ageRestriction}
                                            </p>
                                          )}
                                        </div>
                                      )}
                                    </div>
                                  </label>

                                  {/* Table Mountain Standard vs Fast Track selector */}
                                  {act.hasTicketOption && isChecked && (
                                    <div className="mt-gutter-sm pt-gutter-xs border-t border-light-outline-variant/30 pl-6 flex flex-wrap items-center gap-gutter-sm">
                                      <span className="font-label text-label-sm text-text-heading">
                                        Ticket Option:
                                      </span>
                                      <button
                                        type="button"
                                        onClick={() => onChangeTableMountainOption('standard')}
                                        className={`px-2.5 py-1 rounded-sm font-label text-label-sm border transition-colors ${
                                          tableMountainOption === 'standard'
                                            ? 'bg-brand-navy text-light-on-primary border-brand-navy'
                                            : 'bg-surface-card text-text-heading border-light-outline-variant'
                                        }`}
                                      >
                                        Standard Ticket
                                      </button>
                                      <button
                                        type="button"
                                        onClick={() => onChangeTableMountainOption('fast-track')}
                                        className={`px-2.5 py-1 rounded-sm font-label text-label-sm border transition-colors ${
                                          tableMountainOption === 'fast-track'
                                            ? 'bg-brand-orange text-light-on-primary border-brand-orange'
                                            : 'bg-surface-card text-text-heading border-light-outline-variant'
                                        }`}
                                      >
                                        Fast Track{packageId === 'gold' ? ' (Included in Gold)' : ''}
                                      </button>
                                    </div>
                                  )}
                                </div>
                              );
                            })}
                          </div>
                        </div>
                      )}
                    </div>
                  );
                })}
              </div>

              {/* STEP C: CUSTOMER INFORMATION */}
              <div
                id="customer-details-form"
                className="bg-surface-card rounded shadow-sm border border-light-outline-variant/40 p-gutter-md md:p-gutter-lg"
              >
                <h3 className="font-headline text-headline-md text-text-heading mb-1">
                  Step 3: Traveller &amp; Collection Details
                </h3>
                <p className="font-body text-body-sm text-text-muted mb-gutter-md">
                  Complete your details below to generate your full Group2Africa quotation preview and PDF.
                </p>

                {formErrors.length > 0 && (
                  <div
                    role="alert"
                    className="mb-gutter-md p-gutter-sm rounded-sm bg-light-error/10 border border-light-error/40 font-body text-body-sm text-light-error"
                  >
                    Please provide: {formErrors.join(', ')}.
                  </div>
                )}

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-gutter-md">
                  <div>
                    <label className="block font-label text-label-sm text-text-heading mb-1">
                      Full Name *
                    </label>
                    <input
                      type="text"
                      value={customer.fullName}
                      onChange={(e) => onUpdateCustomer({ fullName: e.target.value })}
                      placeholder="e.g. Sarah Jenkins"
                      className="w-full rounded-sm border border-light-outline-variant px-gutter-sm py-2 font-body text-body-sm text-text-heading focus:border-brand-blue focus:ring-brand-blue"
                    />
                  </div>

                  <div>
                    <label className="block font-label text-label-sm text-text-heading mb-1">
                      Email Address *
                    </label>
                    <input
                      type="email"
                      value={customer.email}
                      onChange={(e) => onUpdateCustomer({ email: e.target.value })}
                      placeholder="name@example.com"
                      className="w-full rounded-sm border border-light-outline-variant px-gutter-sm py-2 font-body text-body-sm text-text-heading focus:border-brand-blue focus:ring-brand-blue"
                    />
                  </div>

                  <div>
                    <label className="block font-label text-label-sm text-text-heading mb-1">
                      Contact Number *
                    </label>
                    <div className="flex gap-2">
                      <select
                        aria-label="Country code"
                        value={customer.countryCode}
                        onChange={(e) => onUpdateCustomer({ countryCode: e.target.value })}
                        className="w-36 rounded-sm border border-light-outline-variant px-2 py-2 font-body text-body-sm text-text-heading focus:border-brand-blue focus:ring-brand-blue"
                      >
                        {COUNTRY_CODES.map((c) => (
                          <option key={c.code} value={c.code}>
                            {c.label}
                          </option>
                        ))}
                      </select>
                      <input
                        type="tel"
                        value={customer.phone}
                        onChange={(e) => onUpdateCustomer({ phone: e.target.value })}
                        placeholder="82 000 0000"
                        className="flex-1 min-w-0 rounded-sm border border-light-outline-variant px-gutter-sm py-2 font-body text-body-sm text-text-heading tabular-nums focus:border-brand-blue focus:ring-brand-blue"
                      />
                    </div>
                  </div>

                  <div>
                    <label className="block font-label text-label-sm text-text-heading mb-1">
                      Travel Date *
                    </label>
                    <input
                      type="date"
                      value={customer.travelDate}
                      onChange={(e) => onUpdateCustomer({ travelDate: e.target.value })}
                      className="w-full rounded-sm border border-light-outline-variant px-gutter-sm py-2 font-body text-body-sm text-text-heading tabular-nums focus:border-brand-blue focus:ring-brand-blue"
                    />
                  </div>

                  <div>
                    <label className="block font-label text-label-sm text-text-heading mb-1">
                      Number of Adults *
                    </label>
                    <input
                      type="number"
                      min={1}
                      max={30}
                      value={customer.adults}
                      onChange={(e) =>
                        onUpdateCustomer({
                          adults: Math.max(1, parseInt(e.target.value || '1', 10) || 1),
                        })
                      }
                      className="w-full rounded-sm border border-light-outline-variant px-gutter-sm py-2 font-body text-body-sm text-text-heading tabular-nums focus:border-brand-blue focus:ring-brand-blue"
                    />
                  </div>

                  <div>
                    <label className="block font-label text-label-sm text-text-heading mb-1">
                      Number of Children (Under 18)
                    </label>
                    <input
                      type="number"
                      min={0}
                      max={20}
                      value={customer.children}
                      onChange={(e) =>
                        onUpdateCustomer({
                          children: Math.max(0, parseInt(e.target.value || '0', 10) || 0),
                        })
                      }
                      className="w-full rounded-sm border border-light-outline-variant px-gutter-sm py-2 font-body text-body-sm text-text-heading tabular-nums focus:border-brand-blue focus:ring-brand-blue"
                    />
                  </div>

                  <div className="sm:col-span-2">
                    <label className="block font-label text-label-sm text-text-heading mb-1">
                      Hotel or Collection Address *
                    </label>
                    <input
                      type="text"
                      value={customer.collectionAddress}
                      onChange={(e) =>
                        onUpdateCustomer({ collectionAddress: e.target.value })
                      }
                      placeholder="Hotel name, guesthouse, or Cape Town collection address"
                      className="w-full rounded-sm border border-light-outline-variant px-gutter-sm py-2 font-body text-body-sm text-text-heading focus:border-brand-blue focus:ring-brand-blue"
                    />
                  </div>

                  <div className="sm:col-span-2">
                    <label className="block font-label text-label-sm text-text-heading mb-1">
                      Special Requests
                    </label>
                    <textarea
                      rows={3}
                      value={customer.specialRequests}
                      onChange={(e) =>
                        onUpdateCustomer({ specialRequests: e.target.value })
                      }
                      placeholder="Dietary notes, child booster seats, flight arrival times, accessibility needs, or preferred wineries..."
                      className="w-full rounded-sm border border-light-outline-variant px-gutter-sm py-2 font-body text-body-sm text-text-heading focus:border-brand-blue focus:ring-brand-blue"
                    />
                  </div>
                </div>
              </div>
            </div>

            {/* RIGHT 4 COLS: LIVE QUOTATION SUMMARY SIDEBAR */}
            <aside className="lg:col-span-4 lg:sticky lg:top-6 bg-surface-card rounded shadow-md border border-light-outline-variant/40 overflow-hidden">
              <div className="bg-brand-navy text-surface-card px-gutter-md py-gutter-md">
                <div className="flex items-center justify-between gap-2">
                  <h3 className="font-headline text-headline-sm text-surface-card">
                    Live Quotation Summary
                  </h3>
                  <span className="font-label text-label-sm text-dark-secondary">
                    {calculation.packageConfig.name}
                  </span>
                </div>
                <p className="font-body text-body-sm text-surface-card/85 mt-0.5 tabular-nums">
                  {calculation.adults} Adult{calculation.adults > 1 ? 's' : ''}
                  {calculation.children > 0
                    ? ` · ${calculation.children} Child${calculation.children > 1 ? 'ren' : ''}`
                    : ''}
                  {customer.travelDate ? ` · ${customer.travelDate}` : ''}
                </p>
              </div>

              <div className="p-gutter-md flex flex-col gap-gutter-md">
                {/* Selected Itinerary Organised by Category */}
                <div>
                  <p className="font-label text-label-sm text-text-heading mb-gutter-xs">
                    Itinerary Summary ({calculation.activityLines.length} selected)
                  </p>
                  {calculation.activityLines.length === 0 ? (
                    <p className="font-body text-body-sm text-text-muted">
                      Select destinations or experiences on the left to build your itinerary.
                    </p>
                  ) : (
                    <div className="max-h-56 overflow-y-auto space-y-2 pr-1">
                      {GROUP2AFRICA_CONFIG.categories.map((cat) => {
                        const lines = calculation.activityLines.filter(
                          (l) => l.activity.categoryId === cat.id
                        );
                        if (lines.length === 0) return null;
                        return (
                          <div key={cat.id}>
                            <p className="font-label text-label-sm text-brand-orange">
                              {cat.title}
                            </p>
                            <ul className="space-y-1 mt-0.5">
                              {lines.map((line) => (
                                <li
                                  key={line.activity.id}
                                  className="flex items-center justify-between gap-2 font-body text-body-sm text-text-heading"
                                >
                                  <span className="truncate">
                                    • {line.activity.name}
                                    {line.ticketOptionLabel ? ` (${line.ticketOptionLabel})` : ''}
                                  </span>
                                  <button
                                    type="button"
                                    aria-label={`Remove ${line.activity.name}`}
                                    onClick={() => onToggleActivity(line.activity.id)}
                                    className="text-text-muted hover:text-brand-orange shrink-0"
                                  >
                                    <span className="material-symbols-outlined text-sm" aria-hidden="true">
                                      close
                                    </span>
                                  </button>
                                </li>
                              ))}
                            </ul>
                          </div>
                        );
                      })}
                    </div>
                  )}
                </div>

                {/* Live Cost Breakdown */}
                <div className="border-t border-light-outline-variant/35 pt-gutter-sm space-y-1.5 font-body text-body-sm">
                  <div className="flex justify-between gap-2">
                    <span className="text-text-muted">Private transport &amp; service</span>
                    <span className="text-text-heading font-label tabular-nums">
                      {formatZar(calculation.transportServiceCharge)}
                    </span>
                  </div>
                  <div className="flex justify-between gap-2">
                    <span className="text-text-muted">{calculation.packageConfig.name} package fee</span>
                    <span className="text-text-heading font-label tabular-nums">
                      {formatZar(calculation.packageCost)}
                    </span>
                  </div>
                  <div className="flex justify-between gap-2">
                    <span className="text-text-muted">Standard entrance tickets</span>
                    <span className="text-text-heading font-label tabular-nums">
                      {packageId === 'bronze'
                        ? 'Excluded'
                        : packageId === 'gold'
                          ? 'Included'
                          : formatZar(calculation.entranceTicketsTotal)}
                    </span>
                  </div>
                  <div className="flex justify-between gap-2">
                    <span className="text-text-muted">Fast Track / Upgrades</span>
                    <span className="text-text-heading font-label tabular-nums">
                      {packageId === 'bronze'
                        ? 'Excluded'
                        : packageId === 'gold'
                          ? 'Included'
                          : formatZar(calculation.premiumUpgradesTotal)}
                    </span>
                  </div>
                  <div className="flex justify-between gap-2">
                    <span className="text-text-muted">Optional experiences</span>
                    <span className="text-text-heading font-label tabular-nums">
                      {packageId === 'bronze'
                        ? 'Excluded'
                        : formatZar(calculation.optionalActivitiesTotal)}
                    </span>
                  </div>
                  <div className="flex justify-between gap-2">
                    <span className="text-text-muted">Water &amp; Lunch</span>
                    <span className="text-text-heading font-label tabular-nums">
                      {packageId === 'gold'
                        ? 'Both Included'
                        : packageId === 'silver'
                          ? calculation.lunchIncluded
                            ? `Water + ${formatZar(calculation.lunchCost)}`
                            : 'Water Only'
                          : 'Excluded'}
                    </span>
                  </div>
                </div>

                {/* Estimated Total */}
                <div className="border-t border-light-outline-variant/40 pt-gutter-sm">
                  <div className="flex items-baseline justify-between gap-2">
                    <span className="font-headline text-headline-sm text-text-heading">
                      Estimated Total
                    </span>
                    <span className="font-display text-headline-md text-brand-orange tabular-nums">
                      {formatZar(calculation.group2AfricaTotalZar)}
                    </span>
                  </div>
                  <p className="font-body text-body-sm text-text-muted mt-0.5">
                    Placeholder ZAR rates · {calculation.totalTravellers} traveller
                    {calculation.totalTravellers > 1 ? 's' : ''}
                  </p>

                  {calculation.customerPayableExtrasZar > 0 && (
                    <div className="mt-gutter-sm p-gutter-xs rounded-sm bg-surface-canvas border border-light-outline-variant/35 flex items-center justify-between gap-2 font-body text-body-sm">
                      <span className="text-text-muted">Customer-payable venue est.:</span>
                      <span className="font-label text-text-heading tabular-nums">
                        {formatZar(calculation.customerPayableExtrasZar)}
                      </span>
                    </div>
                  )}
                </div>

                <button
                  type="button"
                  onClick={validateAndOpenPreview}
                  className="w-full py-3 px-gutter-md rounded-sm bg-brand-orange text-light-on-primary font-label text-label-lg hover:bg-light-secondary transition-colors duration-state-change shadow-sm"
                >
                  Preview Full Quotation
                </button>
              </div>
            </aside>
          </div>
        )}
      </div>

      {/* Mobile Sticky Quotation Summary Bar */}
      {viewMode === 'builder' && (
        <div className="lg:hidden fixed bottom-0 inset-x-0 z-40 bg-brand-navy text-surface-card px-gutter-md py-2.5 shadow-lg border-t border-surface-card/15 flex items-center justify-between gap-gutter-sm">
          <div className="min-w-0">
            <p className="font-body text-body-sm text-dark-secondary truncate">
              {calculation.packageConfig.name} · {calculation.activityLines.length} activities
            </p>
            <p className="font-headline text-headline-sm text-surface-card tabular-nums">
              Est. {formatZar(calculation.group2AfricaTotalZar)}
            </p>
          </div>
          <button
            type="button"
            onClick={validateAndOpenPreview}
            className="shrink-0 px-gutter-md py-2 rounded-sm bg-brand-orange text-light-on-primary font-label text-label-sm hover:bg-light-secondary transition-colors"
          >
            Preview Quote
          </button>
        </div>
      )}
    </section>
  );
}
