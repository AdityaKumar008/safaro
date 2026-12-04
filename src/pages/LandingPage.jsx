// ============================================
// 01. IMPORTS
// ============================================
import { useRef, useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import Button from '../components/ui/Button';
import Avatar from '../components/ui/Avatar';
import Stamp from '../components/ui/Stamp';
import SmartImage from '../components/ui/SmartImage';
import PackageCard from '../components/trip/PackageCard';
import DepartureBoard from '../components/trip/DepartureBoard';
import CountUp, { CountUpText } from '../components/ui/CountUp';
import FlightLoop from '../components/ui/FlightLoop';
import { useParallax } from '../hooks/useInteractions';
import {
  packages,
  groupMembers,
  proposals,
  destinationImages,
  marketFacts,
  TRIP_STYLES,
} from '../data/mockData';
import { formatINR, percent } from '../utils/format';
import {
  ArrowRightIcon,
  SearchIcon,
  ShieldCheckIcon,
  GavelIcon,
  TicketIcon,
  WalletIcon,
  BuildingIcon,
  SendIcon,
  CheckCircleIcon,
} from '../components/icons';
import './LandingPage.css';

// ============================================
// 02. STATIC CONTENT
// ============================================
// The bidding flow from the report (sections 04–05), as railway "stations"
const STATIONS = [
  { title: 'Post your trip', text: 'Destination, dates, group size and budget in ₹ — once.' },
  { title: 'Agencies get pinged', text: 'Verified agencies that know the region are notified in seconds.' },
  { title: 'Quotes arrive', text: 'Itineraries and prices come in within 24–48 hours.' },
  { title: 'Compare side by side', text: 'Price, inclusions, ratings and reply times — on one screen.' },
  { title: 'Pay & pack', text: 'Pay by UPI or card, get a digital itinerary and trip kit.' },
];

const AGENCY_PERKS = [
  'Publish packages with day-wise itineraries',
  'Bid on high-intent custom trip requests',
  'Bookings, chat and UPI settlements in one dashboard',
];

const featuredPackages = [packages[0], packages[6], packages[1]];

// The brand tagline from the logo
const TAGLINE = ['Journeys', 'Connected', 'Limitless'];

// Group preview numbers are derived from data — no hard-coded totals
const previewShare = proposals[0].pricePerPerson;
const previewPaid = groupMembers.filter((m) => m.status === 'paid').length;
const previewPct = percent(previewPaid, groupMembers.length);

// ============================================
// 03. COMPONENT
// ============================================
export default function LandingPage() {
  const navigate = useNavigate();
  const [query, setQuery] = useState('');
  const [style, setStyle] = useState('');

  // Clouds, the flight loop and the postcards drift with the mouse,
  // each by a different amount, for a sense of depth
  const heroRef = useRef(null);
  useParallax(heroRef, heroRef);

  function handleSearch(e) {
    e.preventDefault();
    const params = new URLSearchParams();
    if (query.trim()) params.set('q', query.trim());
    if (style) params.set('style', style);
    const qs = params.toString();
    navigate(`/browse${qs ? `?${qs}` : ''}`);
  }

  return (
    <>
      {/* ============================================
          HERO
          ============================================ */}
      <section className="hero" ref={heroRef}>
        {/* Sky: drifting clouds, as in the logo's open sky */}
        <div className="hero__sky" aria-hidden="true">
          <span className="cloud cloud--1" />
          <span className="cloud cloud--2" />
          <span className="cloud cloud--3" />
          <span className="cloud cloud--4" />
        </div>

        <div className="container hero__inner">
          <div className="hero__copy">
            <p className="hero__tagline">
              <span className="visually-hidden">Journeys. Connected. Limitless.</span>
              {TAGLINE.map((word, i) => (
                <span key={word} className="hero__tagline-word" aria-hidden="true" data-reveal style={{ '--reveal-delay': `${i * 160}ms` }}>
                  {word}<i>.</i>
                </span>
              ))}
            </p>
            <h1 className="hero__title" data-reveal style={{ '--reveal-delay': '90ms' }}>
              Tell us the trip.
              <br />
              <span className="accent-italic">Let agencies</span> compete
              <br className="hero__br" /> for it.
            </h1>
            <p className="hero__lede" data-reveal style={{ '--reveal-delay': '180ms' }}>
              Browse curated packages from verified Indian agencies — or post a custom trip
              request and compare competing proposals side by side. Transparent ₹ pricing,
              none of the WhatsApp chaos.
            </p>

            {/* Quick search — styled like a ticket */}
            <form className="hero__search" onSubmit={handleSearch} role="search" data-reveal style={{ '--reveal-delay': '270ms' }}>
              <label className="hero__search-field">
                <span className="hero__search-label">Where to?</span>
                <span className="hero__search-control">
                  <SearchIcon size={17} />
                  <input
                    type="text"
                    value={query}
                    onChange={(e) => setQuery(e.target.value)}
                    placeholder="Spiti, Kerala, Andaman…"
                    aria-label="Destination or trip name"
                  />
                </span>
              </label>
              <label className="hero__search-field hero__search-field--style">
                <span className="hero__search-label">Trip style</span>
                <select value={style} onChange={(e) => setStyle(e.target.value)} aria-label="Trip style">
                  <option value="">Any style</option>
                  {TRIP_STYLES.map((s) => <option key={s} value={s}>{s}</option>)}
                </select>
              </label>
              <Button type="submit" variant="primary" size="lg" className="hero__search-btn" icon={<ArrowRightIcon size={18} />} iconPosition="right">
                Search
              </Button>
            </form>

            <div className="hero__alt" data-reveal style={{ '--reveal-delay': '340ms' }}>
              or <Link to="/group-request">post a custom trip request <ArrowRightIcon size={14} /></Link>
            </div>
          </div>

          {/* Postcard collage */}
          <div className="hero__visual" aria-hidden="true" data-reveal="zoom" style={{ '--reveal-delay': '150ms' }}>
            <FlightLoop className="hero__loop" />
            <figure className="postcard postcard--a">
              <SmartImage src={destinationImages.ladakhFlags} alt="" eager />
              <figcaption>Pangong · Ladakh</figcaption>
            </figure>
            <figure className="postcard postcard--b">
              <SmartImage src={destinationImages.kerala} alt="" eager />
              <figcaption>Alleppey · Kerala</figcaption>
            </figure>
            <figure className="postcard postcard--c">
              <SmartImage src={destinationImages.jaisalmer} alt="" eager />
              <figcaption>Sam Dunes · Rajasthan</figcaption>
            </figure>

            <Stamp className="hero__stamp" size={128} text="VERIFIED AGENCIES • TRANSPARENT ₹ PRICING • ">
              <ShieldCheckIcon size={30} />
            </Stamp>

            <div className="hero__bid-chip">
              <span className="hero__bid-avatars">
                {proposals.map((p) => <Avatar key={p.id} name={p.agency.name} size={28} />)}
              </span>
              <span>
                <strong>{proposals.length} agencies</strong> bid on a Spiti trip
              </span>
            </div>
          </div>
        </div>
      </section>

      {/* ============================================
          MARKET FACTS (from the report)
          ============================================ */}
      <section className="facts" aria-label="Indian travel in numbers">
        <div className="container facts__inner">
          <p className="facts__intro" data-reveal>
            Indian trips are still planned through Instagram reels, WhatsApp forwards and
            word of mouth. <strong>Safaro puts it on one transparent platform.</strong>
          </p>
          <dl className="facts__list">
            {marketFacts.map((fact, i) => (
              <div key={fact.label} className="facts__item" data-reveal style={{ '--reveal-delay': `${i * 110}ms` }}>
                <dt><CountUpText text={fact.value} duration={1500} /></dt>
                <dd>{fact.label}</dd>
              </div>
            ))}
          </dl>
        </div>
      </section>

      {/* ============================================
          LIVE BOARD
          ============================================ */}
      <section className="section">
        <div className="container live">
          <div className="live__copy" data-reveal="left">
            <span className="eyebrow">01 — The reverse marketplace</span>
            <h2 className="section__title">
              Requests in. <span className="accent-italic">Bids out.</span>
            </h2>
            <p className="section__lede">
              Instead of you chasing agencies, agencies chase your trip. Every request is routed
              to verified operators who know the region — and they compete on price and
              itinerary.
            </p>
            <Button as={Link} to="/group-request" variant="ink" icon={<GavelIcon size={17} />}>
              Post a trip request
            </Button>
          </div>
          <div data-reveal="right" style={{ '--reveal-delay': '120ms' }}>
            <DepartureBoard />
          </div>
        </div>
      </section>

      {/* ============================================
          HOW IT WORKS — the road from the logo
          ============================================ */}
      <section className="section">
        <div className="container">
          <div className="section__head" data-reveal>
            <span className="eyebrow">02 — How it works</span>
            <h2 className="section__title">
              From idea to itinerary in <span className="accent-italic">five stops</span>.
            </h2>
          </div>

          <ol className="railway" data-reveal>
            {STATIONS.map((station, i) => (
              <li key={station.title} className="railway__stop" style={{ '--reveal-delay': `${i * 140}ms` }}>
                <span className="railway__dot" aria-hidden="true" />
                <span className="railway__num">Stop {String(i + 1).padStart(2, '0')}</span>
                <h3>{station.title}</h3>
                <p>{station.text}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      {/* ============================================
          FEATURED PACKAGES
          ============================================ */}
      <section className="section">
        <div className="container">
          <div className="section__head section__head--row" data-reveal>
            <div>
              <span className="eyebrow">03 — Ready-made packages</span>
              <h2 className="section__title">
                Popular <span className="accent-italic">this season</span>
              </h2>
            </div>
            <Button as={Link} to="/browse" variant="ghost" icon={<ArrowRightIcon size={16} />} iconPosition="right">
              View all {packages.length} trips
            </Button>
          </div>

          <div className="featured__grid">
            {featuredPackages.map((pkg, i) => (
              <PackageCard key={pkg.id} pkg={pkg} revealDelay={i * 120} />
            ))}
          </div>
        </div>
      </section>

      {/* ============================================
          GROUP TRAVEL — split payments
          ============================================ */}
      <section className="section">
        <div className="container group">
          <div className="group__copy" data-reveal="left">
            <span className="eyebrow">04 — Travelling as a group?</span>
            <h2 className="section__title">
              Everyone pays <span className="accent-italic">their own share.</span>
            </h2>
            <p className="section__lede">
              Accept a proposal and each traveller pays their part by UPI. Nobody fronts the
              full cost, nobody chases friends for money — and the agency sees committed
              headcount in real time.
            </p>
            <Button as={Link} to="/payment-tracker/grp-001" variant="outline" icon={<WalletIcon size={17} />}>
              See a live group tracker
            </Button>
          </div>

          <div className="group__preview" data-reveal="right" style={{ '--reveal-delay': '120ms' }}>
            <div className="group__preview-head">
              <span className="mono">GRP-001 · Spiti Valley Circuit</span>
              <span className="group__preview-badge"><CountUp value={previewPct} format={(n) => `${Math.round(n)}% paid`} /></span>
            </div>
            <div className="group__preview-avatars">
              {groupMembers.map((m) => (
                <Avatar key={m.id} name={m.name} size={46} status={m.status} />
              ))}
            </div>
            <div className="group__preview-track">
              <div style={{ width: `${previewPct}%` }} />
            </div>
            <div className="group__preview-foot">
              <span><strong>{previewPaid} of {groupMembers.length}</strong> have paid</span>
              <span className="mono"><CountUp value={previewShare * previewPaid} format={formatINR} /> collected</span>
            </div>
          </div>
        </div>
      </section>

      {/* ============================================
          AGENCY CTA — poster band
          ============================================ */}
      <section className="agency-band">
        <FlightLoop tone="light" duration={20} className="agency-band__loop" />
        <div className="container agency-band__inner">
          <div data-reveal="left">
            <span className="eyebrow eyebrow--plain agency-band__eyebrow">
              <BuildingIcon size={15} /> For travel agencies
            </span>
            <h2 className="agency-band__title">
              High-intent leads.
              <br />
              <span className="accent-italic">Not DMs.</span>
            </h2>
          </div>
          <div className="agency-band__side" data-reveal="right" style={{ '--reveal-delay': '120ms' }}>
            <ul className="agency-band__perks">
              {AGENCY_PERKS.map((perk) => (
                <li key={perk}><CheckCircleIcon size={16} /> {perk}</li>
              ))}
            </ul>
            <div className="agency-band__actions">
              <Button as={Link} to="/signup?role=agency" variant="accent" size="lg" icon={<SendIcon size={17} />}>
                List your agency — free
              </Button>
              <Button as={Link} to="/agency-dashboard" variant="ghost" className="agency-band__ghost" icon={<TicketIcon size={16} />}>
                Preview the dashboard
              </Button>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
