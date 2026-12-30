import React from 'react';
import { motion } from 'framer-motion';
import {
  FileDown,
  ExternalLink,
  Check,
  Sparkles,
  Film,
  Share2,
  Phone,
  Mail,
  Instagram
} from 'lucide-react';

const SMM_PACKAGES = [
  {
    name: 'STARTER',
    price: '₹7,999',
    featured: false,
    features: [
      '1 platform',
      '8 static posts',
      '10 reels',
      '8 stories',
      'Captions & hashtags',
      'Monthly content calendar',
      'Scheduling and publishing'
    ]
  },
  {
    name: 'GROWTH',
    price: '₹12,999',
    featured: true,
    badge: 'Popular',
    features: [
      '2 platforms',
      '12 static posts',
      '20 reels',
      '12 stories',
      'Captions & hashtags',
      'Content calendar',
      'Scheduling and publishing',
      'Basic engagement management',
      'Monthly performance report'
    ]
  },
  {
    name: 'PROFESSIONAL',
    price: '₹19,999',
    featured: false,
    features: [
      'Up to 3 platforms',
      '16 static posts',
      '25 reels',
      '20 stories',
      'Captions & hashtags',
      'Content calendar',
      'Scheduling and publishing',
      'Basic engagement management',
      'Monthly performance report',
      'Monthly strategy review'
    ]
  }
];

const ADDONS = [
  { service: 'Social media account setup', rate: '₹1,500 onwards' },
  { service: 'Carousel design', rate: '₹800 – ₹1,500' },
  { service: 'Additional static post', rate: '₹500 – ₹1,000' },
  { service: 'Meta Ads management', rate: '₹4,000 onwards / month' },
  { service: 'On-location shoot', rate: 'Custom quote' }
];

const EDITING_RATES = [
  { name: 'Basic Reel', rate: '₹800 – ₹1,200' },
  { name: 'Professional Reel', rate: '₹1,500 – ₹2,500' },
  { name: 'Cinematic Reel', rate: '₹2,500 – ₹4,000' },
  { name: 'YouTube video (10–15 min)', rate: '₹3,000 – ₹6,000' },
  { name: 'Promotional / Ad video', rate: '₹4,000 – ₹10,000' }
];

const EDITING_FEATURES = [
  'Clean cuts, pacing & transitions',
  'Colour correction',
  'Sound design & music sync',
  'Subtitles / captions',
  'Motion graphics as required'
];

export default function BrochureSection() {
  return (
    <section className="section brochure-section section-shell" id="brochure">
      <div className="section-label">
        <span>04</span>
        <i />
        SERVICES BROCHURE &amp; PACKAGES
      </div>

      <div className="section-header-row">
        <div>
          <span className="section-badge">
            <Sparkles size={13} /> JASS EDITZ STUDIO
          </span>
          <h2 className="section-title">
            MAKE YOUR BRAND <br />
            <span className="gradient-text">IMPOSSIBLE TO IGNORE.</span>
          </h2>
        </div>
        <p className="section-subtitle">
          Strategic social media management, high-retention video editing, and creative content — transparent monthly packages and per-project rates in INR.
        </p>
      </div>

      {/* Download / Open PDF Controls */}
      <div className="brochure-cta-row">
        <a
          href="/Jass_Editz_Brochure.pdf"
          download="Jass_Editz_Brochure.pdf"
          className="button button-primary"
        >
          <FileDown size={16} />
          <span>DOWNLOAD BROCHURE (PDF)</span>
        </a>
        <a
          href="/Jass_Editz_Brochure.pdf"
          target="_blank"
          rel="noopener noreferrer"
          className="button button-secondary"
        >
          <ExternalLink size={16} />
          <span>VIEW FULL BROCHURE</span>
        </a>
      </div>

      {/* Social Media Management Packages */}
      <div className="brochure-block-header">
        <Share2 size={16} />
        <span>SOCIAL MEDIA MANAGEMENT — MONTHLY PACKAGES (INR)</span>
      </div>

      <div className="brochure-packages-grid">
        {SMM_PACKAGES.map((pkg, idx) => (
          <motion.article
            key={pkg.name}
            className={`brochure-package-card liquid-sheen-card ${pkg.featured ? 'is-featured' : ''}`}
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-40px' }}
            transition={{ duration: 0.5, delay: idx * 0.08 }}
          >
            <div className="brochure-pkg-top">
              <span className="brochure-pkg-name">{pkg.name}</span>
              {pkg.badge && <span className="brochure-pkg-badge">{pkg.badge}</span>}
            </div>
            <div className="brochure-pkg-price">{pkg.price}</div>
            <span className="brochure-pkg-period">per month</span>
            <div className="brochure-divider" />
            <ul className="brochure-pkg-list">
              {pkg.features.map((feat) => (
                <li key={feat}>
                  <Check size={13} className="check-icon" />
                  <span>{feat}</span>
                </li>
              ))}
            </ul>
            <a href="#contact" className="button button-secondary brochure-pkg-btn">
              <span>CHOOSE {pkg.name}</span>
            </a>
          </motion.article>
        ))}
      </div>

      {/* Add-On Services */}
      <div className="brochure-panel liquid-sheen-card">
        <div className="brochure-block-header compact">
          <span>ADD-ON SERVICES</span>
        </div>
        <div className="brochure-rates-table">
          {ADDONS.map((item) => (
            <div key={item.service} className="brochure-rate-row">
              <span className="brochure-rate-name">{item.service}</span>
              <span className="brochure-rate-val">{item.rate}</span>
            </div>
          ))}
        </div>
        <p className="brochure-footnote">
          Note: Packages assume client-provided footage; shoots, ad spend and taxes if applicable are extra. Exact deliverables and timelines confirmed in proposal.
        </p>
      </div>

      {/* Video Editing Services */}
      <div className="brochure-block-header" style={{ marginTop: '2.5rem' }}>
        <Film size={16} />
        <span>VIDEO EDITING SERVICES — PER-PROJECT RATES (INR)</span>
      </div>

      <div className="brochure-panel liquid-sheen-card">
        <div className="brochure-rates-table">
          {EDITING_RATES.map((item) => (
            <div key={item.name} className="brochure-rate-row">
              <span className="brochure-rate-name">{item.name}</span>
              <span className="brochure-rate-val accent">{item.rate}</span>
            </div>
          ))}
        </div>

        <div className="brochure-editing-split">
          <div className="brochure-mini-box">
            <span className="brochure-mini-title">MONTHLY REEL PACKAGES</span>
            <div className="brochure-rate-row tight">
              <span>12 reels</span>
              <strong className="brochure-rate-val accent">₹10,000</strong>
            </div>
            <div className="brochure-rate-row tight">
              <span>16 reels</span>
              <strong className="brochure-rate-val accent">₹18,000</strong>
            </div>
          </div>

          <div className="brochure-mini-box">
            <span className="brochure-mini-title">EDITING FEATURES</span>
            <ul className="brochure-pkg-list compact">
              {EDITING_FEATURES.map((feat) => (
                <li key={feat}>
                  <Check size={13} className="check-icon" />
                  <span>{feat}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>

        <p className="brochure-footnote">
          Final quote depends on footage quality, duration, complexity, revisions and turnaround.
        </p>
      </div>

      {/* Brochure Quick Contact Strip */}
      <div className="brochure-contact-strip">
        <a href="tel:+918360639658" className="brochure-contact-pill">
          <Phone size={14} />
          <span>+91 8360639658</span>
        </a>
        <a href="mailto:jasseditz5911@gmail.com" className="brochure-contact-pill">
          <Mail size={14} />
          <span>jasseditz5911@gmail.com</span>
        </a>
        <a
          href="https://www.instagram.com/jaskaran_saab1/"
          target="_blank"
          rel="noopener noreferrer"
          className="brochure-contact-pill"
        >
          <Instagram size={14} />
          <span>@jaskaran_saab1</span>
        </a>
      </div>
    </section>
  );
}
