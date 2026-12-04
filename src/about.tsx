import React from 'react';
import { createRoot } from 'react-dom/client';
import { IMAGES } from './data/g2aData';
import { getImageAsset } from './data/imageAssets';
import './index.css';

const SITE_BASE_URL = import.meta.env.BASE_URL;
const ABOUT_STORY_ASSET = getImageAsset('about-story');

export function AboutPage() {
  return (
    <main className="min-h-screen bg-light-background text-text-heading">
      <header className="relative z-10 border-b border-light-outline-variant/30 bg-surface-card">
        <div className="mx-auto flex max-w-6xl items-center justify-between gap-4 px-gutter-md py-3.5 md:px-gutter-lg">
          <a href={SITE_BASE_URL} className="flex items-center shrink-0" aria-label="G2A Tours & Safaris home">
            <img
              src={IMAGES.brandLogo}
              alt="Group2Africa Tours & Safaris — Discover Africa. Experience the Extraordinary."
              className="h-auto w-[175px] sm:w-[190px] md:w-[210px] object-contain"
            />
          </a>
          <nav className="flex items-center gap-5 font-label text-label-sm text-text-heading">
            <a href={SITE_BASE_URL} className="hover:text-brand-orange">
              Home
            </a>
            <a
              href={`${SITE_BASE_URL}#popular-destinations`}
              className="hidden sm:inline hover:text-brand-orange"
            >
              Destinations
            </a>
            <a href={`${SITE_BASE_URL}#popular-tours`} className="hidden sm:inline hover:text-brand-orange">
              Popular Tours
            </a>
          </nav>
        </div>
      </header>

      <section className="relative flex min-h-[340px] items-center overflow-hidden px-gutter-md py-section md:min-h-[420px] md:px-gutter-lg">
        <img
          src={IMAGES.localHeroCapeTown}
          alt="Cape Town coastline"
          className="absolute inset-0 h-full w-full object-cover"
        />
        <div className="absolute inset-0 bg-dark-surface/65"></div>
        <div className="relative z-10 mx-auto w-full max-w-6xl">
          <p className="font-label text-label-sm text-dark-secondary">
            A Division of G2A GROUP
          </p>
          <h1 className="mt-3 max-w-2xl font-display text-display-lg-mobile text-surface-card md:text-display-lg">
            About G2A Tours &amp; Safaris
          </h1>
          <p className="mt-4 max-w-2xl font-body text-body-md text-surface-card/90">
            Discover the people, purpose and values behind your African travel experience.
          </p>
        </div>
      </section>

      <section className="mx-auto grid max-w-6xl grid-cols-1 gap-gutter-xl px-gutter-md py-section md:grid-cols-2 md:px-gutter-lg">
        <div>
          <p className="font-label text-label-sm text-brand-orange">
            Our Story
          </p>
          <h2 className="mt-2 font-headline text-headline-lg text-text-heading">
            Connecting travellers with Africa
          </h2>
          <div className="mt-gutter-md space-y-4 font-body text-body-md text-text-muted">
            <p>
              G2A Tours &amp; Safaris is a South African-based tourism and destination management
              company dedicated to delivering exceptional travel experiences across South Africa
              and the African continent.
            </p>
            <p>
              We specialise in tailor-made tours, wildlife safaris, cultural experiences, private
              transportation and holiday packages for international visitors, families, corporate
              clients and travel agencies.
            </p>
            <p>
              Our aim is to showcase the beauty, diversity, wildlife, culture and hospitality of
              Africa through professional tourism services and memorable travel experiences.
            </p>
          </div>
        </div>
        <div className="flex flex-col">
          <div className="aspect-[4/3] w-full overflow-hidden rounded-sm bg-light-surface-container">
            <img
              src={ABOUT_STORY_ASSET.imageUrl}
              alt={ABOUT_STORY_ASSET.description}
              referrerPolicy="no-referrer"
              style={{ objectPosition: ABOUT_STORY_ASSET.objectPosition }}
              className="h-full w-full object-cover"
            />
          </div>
          <p className="mt-1.5 text-right font-body text-[11px] text-text-muted">
            Photo by{' '}
            <a
              href={ABOUT_STORY_ASSET.photographerUrl}
              target="_blank"
              rel="noreferrer"
              className="underline underline-offset-2 hover:text-brand-orange"
            >
              {ABOUT_STORY_ASSET.photographer}
            </a>{' '}
            on{' '}
            <a
              href={ABOUT_STORY_ASSET.pexelsUrl}
              target="_blank"
              rel="noreferrer"
              className="underline underline-offset-2 hover:text-brand-orange"
            >
              Pexels
            </a>
          </p>
        </div>

        <div id="mission" className="border-t border-light-outline-variant/30 pt-gutter-lg">
          <span className="material-symbols-outlined text-2xl text-brand-orange" aria-hidden="true">
            flag
          </span>
          <h3 className="mt-2 font-headline text-headline-md">Our Mission</h3>
          <p className="mt-2 font-body text-body-md text-text-muted">
            To provide reliable, professional and memorable travel experiences while promoting
            African tourism, creating business partnerships and supporting sustainable tourism.
          </p>
        </div>
        <div id="vision" className="border-t border-light-outline-variant/30 pt-gutter-lg">
          <span className="material-symbols-outlined text-2xl text-brand-orange" aria-hidden="true">
            visibility
          </span>
          <h3 className="mt-2 font-headline text-headline-md">Our Vision</h3>
          <p className="mt-2 font-body text-body-md text-text-muted">
            To become a recognised international African tourism brand, connecting global
            travellers with authentic African destinations and experiences.
          </p>
        </div>

        <div
          id="values"
          className="md:col-span-2 border-t border-light-outline-variant/30 pt-gutter-lg"
        >
          <h3 className="font-headline text-headline-md">Our Values</h3>
          <div className="mt-gutter-md grid grid-cols-2 gap-gutter-md sm:grid-cols-3">
            {[
              'Professionalism',
              'Integrity',
              'Customer Satisfaction',
              'Cultural Diversity',
              'Safety & Reliability',
              'Sustainable Tourism',
            ].map((value) => (
              <div
                key={value}
                className="flex items-center gap-2 font-label text-label-sm text-text-heading"
              >
                <span className="material-symbols-outlined text-brand-orange" aria-hidden="true">
                  check_circle
                </span>
                {value}
              </div>
            ))}
          </div>
        </div>
      </section>

      <footer className="relative isolate overflow-hidden bg-dark-surface text-surface-card">
        <img
          src={IMAGES.localHeroCapeTown}
          alt=""
          aria-hidden="true"
          className="absolute inset-0 h-full w-full object-cover"
        />
        <div className="absolute inset-0 bg-dark-surface/90"></div>
        <div className="relative z-10 mx-auto max-w-6xl px-gutter-md py-gutter-xl md:px-gutter-lg">
          <div className="flex flex-col gap-5 sm:flex-row sm:items-center sm:justify-between">
            <div className="flex flex-col items-start gap-2.5">
              <a
                href={SITE_BASE_URL}
                className="inline-flex w-fit items-center"
                aria-label="G2A Tours & Safaris home"
              >
                <img
                  src={IMAGES.brandLogo}
                  alt="Group2Africa Tours & Safaris — Discover Africa. Experience the Extraordinary."
                  className="h-[76px] w-[205px] object-contain object-left sm:h-[82px] sm:w-[220px] md:h-[90px] md:w-[238px]"
                />
              </a>
              <p className="font-label text-label-sm text-surface-card/75">A Division of G2A GROUP</p>
              <p className="font-body text-body-sm text-surface-card/80">
                Discover Africa. Experience the Extraordinary.
              </p>
            </div>
            <a
              href={`${SITE_BASE_URL}#footer-contact`}
              className="inline-flex items-center justify-center rounded-sm bg-brand-orange px-gutter-lg py-3 font-label text-label-sm text-white hover:bg-light-secondary"
            >
              Plan Your Trip
            </a>
          </div>
          <p className="mt-6 border-t border-surface-card/15 pt-4 text-center font-body text-[11px] text-surface-card/65">
            Photography via{' '}
            <a
              href="https://www.pexels.com"
              target="_blank"
              rel="noreferrer"
              className="underline underline-offset-2 hover:text-white"
            >
              Pexels
            </a>
            {' · '}Photo by{' '}
            <a
              href={ABOUT_STORY_ASSET.photographerUrl}
              target="_blank"
              rel="noreferrer"
              className="underline underline-offset-2 hover:text-white"
            >
              {ABOUT_STORY_ASSET.photographer}
            </a>
            .
          </p>
        </div>
      </footer>
    </main>
  );
}

createRoot(document.getElementById('root')!).render(<AboutPage />);
