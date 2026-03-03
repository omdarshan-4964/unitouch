"use client";

import Image from "next/image";
import { useState } from "react";
import {
  Zap,
  Briefcase,
  Camera,
  Users,
  Check,
  X,
  Menu,
  ArrowRight,
} from "lucide-react";

/* ─────────────────────────────────────────────
   FINGERPRINT LOGO SVG
───────────────────────────────────────────── */
function FingerprintLogo({ size = 44 }: { size?: number }) {
  return (
    <svg
      width={Math.round(size * (40 / 44))}
      height={size}
      viewBox="0 0 40 44"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
    >
      <path d="M20 2C10 2 2 10 2 20V32C2 38 6 42 12 42" stroke="#111" strokeWidth="2" strokeLinecap="round" />
      <path d="M20 7C13 7 7 13 7 20V32C7 36 10 39 14 40" stroke="#111" strokeWidth="2" strokeLinecap="round" />
      <path d="M20 12C16 12 12 16 12 20V32C12 35 15 37 18 38" stroke="#111" strokeWidth="2" strokeLinecap="round" />
      <path d="M20 17C18 17 17 18.5 17 20V32C17 34 18.5 35 20 35" stroke="#111" strokeWidth="2" strokeLinecap="round" />
      <path d="M20 2C30 2 38 10 38 20V32C38 38 34 42 28 42" stroke="#111" strokeWidth="2" strokeLinecap="round" />
      <path d="M20 7C27 7 33 13 33 20V32C33 36 30 39 26 40" stroke="#111" strokeWidth="2" strokeLinecap="round" />
      <path d="M20 12C24 12 28 16 28 20V32C28 35 25 37 22 38" stroke="#111" strokeWidth="2" strokeLinecap="round" />
    </svg>
  );
}

/* ─────────────────────────────────────────────
   NAVBAR
───────────────────────────────────────────── */
function Navbar() {
  const [mobileOpen, setMobileOpen] = useState(false);

  const links = [
    { label: "How It Works", href: "#how-it-works" },
    { label: "Use Cases", href: "#use-cases" },
    { label: "Pricing", href: "#pricing" },
  ];

  return (
    <>
      <nav className="fixed top-0 left-0 right-0 z-50 bg-white rounded-bl-3xl rounded-br-3xl px-10 py-5 flex items-center justify-between">
        <a href="#" aria-label="Unitouch home">
          <FingerprintLogo size={44} />
        </a>

        <div className="hidden md:flex items-center gap-12">
          {links.map((l) => (
            <a
              key={l.label}
              href={l.href}
              className="text-[#111111] text-[16px] font-medium hover:opacity-70 transition-opacity whitespace-nowrap"
            >
              {l.label}
            </a>
          ))}
        </div>

        <button
          className="md:hidden text-[#111111] p-1"
          onClick={() => setMobileOpen(true)}
          aria-label="Open menu"
        >
          <Menu size={24} />
        </button>
      </nav>

      {mobileOpen && (
        <div className="fixed inset-0 z-50 bg-white flex flex-col items-center justify-center gap-8">
          <button
            className="absolute top-6 right-8 text-[#111111]"
            onClick={() => setMobileOpen(false)}
            aria-label="Close menu"
          >
            <X size={28} />
          </button>
          {links.map((l) => (
            <a
              key={l.label}
              href={l.href}
              onClick={() => setMobileOpen(false)}
              className="text-[#111111] text-[24px] font-bold hover:opacity-60 transition-opacity"
            >
              {l.label}
            </a>
          ))}
        </div>
      )}
    </>
  );
}

/* ─────────────────────────────────────────────
   HERO
───────────────────────────────────────────── */
function Hero() {
  return (
    <section className="relative mx-4 mt-[84px] rounded-3xl overflow-hidden min-h-[80vh] flex items-center justify-center">
      <Image
        src="https://images.unsplash.com/photo-1556742049-0cfed4f6a45d?w=1400&q=80"
        alt="Hand tapping NFC card to phone"
        fill
        className="object-cover"
        priority
        unoptimized
      />
      <div className="absolute inset-0 bg-black/50" />

      <div className="relative z-10 flex flex-col items-center text-center px-6 py-24 gap-6 max-w-4xl">
        {/* Headline — 32px 700 */}
        <h1 className="text-[32px] font-bold text-white tracking-[-0.04em] leading-none">
          Your Identity. One Tap. Zero Friction.
        </h1>
        {/* Sub-headline — 22px 500 */}
        <p className="text-[22px] font-medium text-[#999999] leading-[1.2] max-w-lg">
          Replace outdated business cards with a smart NFC card that instantly
          shares your professional profile — modern networking for modern
          professionals.
        </p>
        <a
          href="#pricing"
          className="mt-2 inline-flex items-center gap-2 bg-white text-black text-[15px] font-medium rounded-full px-7 py-3 hover:bg-gray-100 transition-colors"
        >
          Order Your Unitouch Card
          <ArrowRight size={15} />
        </a>
      </div>
    </section>
  );
}

/* ─────────────────────────────────────────────
   PROBLEM SECTION
───────────────────────────────────────────── */
interface ProblemCardProps {
  imageLeft?: boolean;
  headline: string;
  subtext: string;
  imageSrc: string;
  imageAlt: string;
}

function ProblemCard({
  imageLeft = false,
  headline,
  subtext,
  imageSrc,
  imageAlt,
}: ProblemCardProps) {
  return (
    <div className="flex flex-col md:flex-row items-center gap-10 md:gap-16 py-16 md:py-20">
      {imageLeft && (
        <div className="w-full md:w-[48%] relative h-[200px] md:h-[280px] rounded-2xl overflow-hidden flex-shrink-0">
          <Image src={imageSrc} alt={imageAlt} fill className="object-cover" unoptimized />
        </div>
      )}

      <div className="flex-1 min-w-0">
        {/* Headline — 32px 700 */}
        <h3 className="text-white text-[32px] font-bold tracking-[-0.03em] leading-none mb-4">
          {headline}
        </h3>
        {/* Sub-headline — 22px 500 */}
        <p className="text-[22px] font-medium text-[#888888] leading-[1.2] max-w-sm">
          {subtext}
        </p>
      </div>

      {!imageLeft && (
        <div className="w-full md:w-[48%] relative h-[200px] md:h-[280px] rounded-2xl overflow-hidden flex-shrink-0">
          <Image src={imageSrc} alt={imageAlt} fill className="object-cover" unoptimized />
        </div>
      )}
    </div>
  );
}

function ProblemSection() {
  return (
    <section className="max-w-6xl mx-auto px-6">
      <div className="divide-y divide-white/[0.07]">
        <ProblemCard
          headline="Paper cards get lost."
          subtext="Traditional cards are easily misplaced and rarely remembered."
          imageSrc="https://images.unsplash.com/photo-1589998059171-988d887df646?w=600&q=80"
          imageAlt="Pile of business cards"
        />
        <ProblemCard
          imageLeft
          headline="QR codes feel awkward."
          subtext="They're clunky, impersonal, and hard to adopt in real business moments."
          imageSrc="https://images.unsplash.com/photo-1622547748225-3fc4abd2cca0?w=600&q=80"
          imageAlt="Person scanning QR code"
        />
        <ProblemCard
          headline="Contact saving is slow."
          subtext="Manual entry makes your connection forgettable."
          imageSrc="https://images.unsplash.com/photo-1512941937669-90a1b58e7e9c?w=600&q=80"
          imageAlt="Person typing on phone with business card"
        />
      </div>
    </section>
  );
}

/* ─────────────────────────────────────────────
   PITCH SECTION
───────────────────────────────────────────── */
interface FeatureCardProps {
  imageSrc: string;
  imageAlt: string;
  title: string;
  description: string;
}

function FeatureCard({ imageSrc, imageAlt, title, description }: FeatureCardProps) {
  return (
    <div className="bg-[#111111] rounded-2xl overflow-hidden flex flex-col">
      <div className="relative h-[220px] w-full">
        <Image src={imageSrc} alt={imageAlt} fill className="object-cover" unoptimized />
      </div>
      <div className="p-6 flex flex-col gap-3">
        {/* Headline — 32px 700 */}
        <h4 className="text-white text-[32px] font-bold leading-none tracking-[-0.03em]">
          {title}
        </h4>
        {/* Sub-headline — 22px 500 */}
        <p className="text-[22px] font-medium text-[#888888] leading-[1.2]">
          {description}
        </p>
      </div>
    </div>
  );
}

function PitchSection() {
  return (
    <section className="px-6 py-16 md:py-28 max-w-6xl mx-auto">
      <div className="text-center mb-16">
        {/* Headline — 32px 700 */}
        <h2 className="text-white text-[32px] font-bold tracking-[-0.03em] leading-none mb-5 max-w-2xl mx-auto">
          Modern professionals don&apos;t hand over cards.
          <br />
          They command presence.
        </h2>
        {/* Sub-headline — 22px 500 */}
        <p className="text-[22px] font-medium text-[#888888] leading-[1.2] italic">
          Unitouch isn&apos;t just a card. It&apos;s your digital identity and status symbol.
        </p>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-5 md:gap-6">
        <FeatureCard
          imageSrc="https://images.unsplash.com/photo-1556742049-0cfed4f6a45d?w=400&q=80"
          imageAlt="NFC tap sharing"
          title="Instant sharing."
          description="Your data transfers in a single tap."
        />
        <FeatureCard
          imageSrc="https://images.unsplash.com/photo-1521791136064-7986c2920216?w=400&q=80"
          imageAlt="Hands exchanging contact"
          title="No app needed."
          description="Works seamlessly with any smartphone."
        />
        <FeatureCard
          imageSrc="https://images.unsplash.com/photo-1611532736597-de2d4265fba3?w=400&q=80"
          imageAlt="Phone showing profile"
          title="Custom profile."
          description="Showcase your own digital presence."
        />
      </div>
    </section>
  );
}

/* ─────────────────────────────────────────────
   HOW IT WORKS
───────────────────────────────────────────── */
interface StepProps {
  imageLeft?: boolean;
  headline: string;
  description: string;
  imageSrc: string;
  imageAlt: string;
}

function Step({ imageLeft = false, headline, description, imageSrc, imageAlt }: StepProps) {
  return (
    <div className="flex flex-col md:flex-row items-center gap-10 md:gap-16">
      {imageLeft && (
        <div className="w-full md:w-[52%] relative h-[250px] md:h-[400px] rounded-3xl overflow-hidden flex-shrink-0">
          <Image src={imageSrc} alt={imageAlt} fill className="object-cover" unoptimized />
        </div>
      )}
      <div className="flex-1 min-w-0">
        {/* Headline — 32px 700 */}
        <h3 className="text-white text-[32px] font-bold tracking-[-0.03em] leading-none mb-4">
          {headline}
        </h3>
        {/* Sub-headline — 22px 500 */}
        <p className="text-[22px] font-medium text-[#777777] tracking-[-0.01em] leading-[1.2]">
          {description}
        </p>
      </div>
      {!imageLeft && (
        <div className="w-full md:w-[52%] relative h-[250px] md:h-[400px] rounded-3xl overflow-hidden flex-shrink-0">
          <Image src={imageSrc} alt={imageAlt} fill className="object-cover" unoptimized />
        </div>
      )}
    </div>
  );
}

function HowItWorks() {
  return (
    <section
      id="how-it-works"
      className="px-6 py-16 md:py-28 max-w-6xl mx-auto scroll-mt-24"
    >
      {/* Section title — 32px 700 */}
      <h2 className="text-white text-[32px] font-bold tracking-[-0.03em] text-center mb-16 md:mb-20">
        How It Works
      </h2>

      <div className="flex flex-col gap-16 md:gap-24">
        <Step
          headline="Step 1: Tap card."
          description="Your Unitouch card is ready to use — no pairing, no app, no friction."
          imageSrc="https://images.unsplash.com/photo-1556742049-0cfed4f6a45d?w=800&q=80"
          imageAlt="NFC card tap"
        />
        <Step
          imageLeft
          headline="Step 2: Profile opens."
          description="Their phone instantly shows your digital profile, beautifully formatted."
          imageSrc="https://images.unsplash.com/photo-1611532736597-de2d4265fba3?w=800&q=80"
          imageAlt="Phone showing profile"
        />
        <Step
          headline="Step 3: Save contact."
          description="They save you seamlessly — one tap to their contacts, forever remembered."
          imageSrc="https://images.unsplash.com/photo-1563986768494-4dee2763ff3f?w=800&q=80"
          imageAlt="NFC card close-up"
        />
      </div>
    </section>
  );
}

/* ─────────────────────────────────────────────
   USE CASES
───────────────────────────────────────────── */
function UseCases() {
  const cases = [
    { icon: Zap, label: "Entrepreneurs" },
    { icon: Briefcase, label: "Real Estate" },
    { icon: Camera, label: "Influencers" },
    { icon: Users, label: "Teams" },
  ];

  return (
    <section
      id="use-cases"
      className="px-6 py-16 md:py-28 max-w-6xl mx-auto scroll-mt-24"
    >
      {/* Section title — 32px 700 */}
      <h2 className="text-white text-[32px] font-bold tracking-[-0.03em] text-center mb-16">
        Built for Every Professional
      </h2>
      <div className="grid grid-cols-2 md:grid-cols-4 gap-6 md:gap-8">
        {cases.map(({ icon: Icon, label }) => (
          <div key={label} className="flex flex-col items-center gap-4 group">
            <div className="w-16 h-16 rounded-2xl bg-[#111111] p-4 flex items-center justify-center group-hover:bg-[#1a1a1a] transition-colors">
              <Icon size={24} className="text-[#888888]" />
            </div>
            {/* Label — 22px 500 */}
            <span className="text-[22px] font-medium text-white text-center">
              {label}
            </span>
          </div>
        ))}
      </div>
    </section>
  );
}

/* ─────────────────────────────────────────────
   STATS + CLIENTS
───────────────────────────────────────────── */
function StatsSection() {
  const clients = [
    "Chai Sutta Bar",
    "Madhuram",
    "Sanjeev Seth (Khau Dost)",
    "Swami Samarth Idli Gruh",
  ];

  return (
    <section className="px-6 py-16 md:py-28 max-w-6xl mx-auto">
      {/* Stats — numbers kept large, labels 22px 500 */}
      <div className="flex flex-col md:flex-row gap-12 md:gap-24 justify-center items-center mb-20">
        <div className="text-center">
          <p className="text-white text-[80px] font-extrabold tracking-[-0.05em] leading-none">
            100+
          </p>
          <p className="text-[22px] font-medium text-[#888888] leading-[1.2] mt-3">
            Professionals
          </p>
        </div>
        <div className="hidden md:block w-px h-24 bg-white/10" />
        <div className="text-center">
          <p className="text-white text-[80px] font-extrabold tracking-[-0.05em] leading-none">
            3x
          </p>
          <p className="text-[22px] font-medium text-[#888888] leading-[1.2] mt-3">
            More connections
          </p>
        </div>
      </div>

      {/* Clients */}
      <div className="border-t border-white/10 pt-12">
        <p className="text-[11px] font-medium tracking-[0.12em] text-[#666666] uppercase text-center mb-8">
          Our Clients
        </p>
        <div className="flex flex-wrap items-center justify-center gap-y-3 gap-x-3">
          {clients.map((c) => (
            <span
              key={c}
              className="px-5 py-2.5 rounded-full bg-white/[0.07] border border-white/10 text-[22px] font-medium text-white whitespace-nowrap hover:bg-white/12 transition-colors"
            >
              {c}
            </span>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ─────────────────────────────────────────────
   PRICING
───────────────────────────────────────────── */
interface PricingFeature {
  text: string;
}

interface PricingCardProps {
  label: string;
  price?: string;
  originalPrice?: string;
  features: PricingFeature[];
  buttonText: string;
  highlighted?: boolean;
  contactOnly?: boolean;
}

function PricingCard({
  label,
  price,
  originalPrice,
  features,
  buttonText,
  highlighted = false,
  contactOnly = false,
}: PricingCardProps) {
  return (
    <div
      className={`bg-[#111111] rounded-2xl p-7 flex flex-col gap-6 border ${
        highlighted ? "border-white/30" : "border-white/10"
      }`}
    >
      <div>
        <p className="text-[11px] font-medium tracking-[0.12em] text-[#666666] uppercase mb-4">
          {label}
        </p>
        {contactOnly ? (
          /* Price display — kept at 40px extrabold (display number) */
          <p className="text-white text-[40px] font-extrabold tracking-[-0.03em] leading-none">
            Contact Us
          </p>
        ) : (
          <div className="flex items-baseline gap-3">
            <p className="text-white text-[40px] font-extrabold tracking-[-0.03em]">
              {price}
            </p>
            {originalPrice && (
              <p className="text-[#888888] text-base line-through">{originalPrice}</p>
            )}
          </div>
        )}
      </div>

      <ul className="flex flex-col gap-3 flex-1">
        {features.map(({ text }) => (
          <li key={text} className="flex items-start gap-3">
            <Check size={16} className="text-white mt-1 shrink-0" />
            {/* Feature items — 22px 500 */}
            <span className="text-[22px] font-medium text-[#888888] leading-[1.2]">
              {text}
            </span>
          </li>
        ))}
      </ul>

      <a
        href="#"
        className={`w-full text-center text-[15px] font-medium py-3.5 rounded-lg transition-colors ${
          highlighted
            ? "bg-white text-black hover:bg-gray-100"
            : "bg-[#1a1a1a] text-white hover:bg-[#222222]"
        }`}
      >
        {buttonText}
      </a>
    </div>
  );
}

function PricingSection() {
  return (
    <section
      id="pricing"
      className="px-6 py-16 md:py-28 max-w-6xl mx-auto scroll-mt-24"
    >
      <div className="text-center mb-16">
        {/* Section title — 32px 700 */}
        <h2 className="text-white text-[32px] font-bold tracking-[-0.03em] mb-4">
          Plans & Pricing
        </h2>
        {/* Sub-headline — 22px 500 */}
        <p className="text-[22px] font-medium text-[#888888] leading-[1.2]">
          For modern professionals.
        </p>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-5 md:gap-6">
        <PricingCard
          label="Basic Card"
          price="₹499"
          originalPrice="₹999"
          features={[
            { text: "White finish" },
            { text: "Standard profile" },
            { text: "NFC enabled" },
          ]}
          buttonText="Customize & Order"
        />
        <PricingCard
          label="Premium Card"
          price="₹999"
          originalPrice="₹1999"
          features={[
            { text: "Everything in Basic" },
            { text: "Custom name" },
            { text: "Brand logo" },
            { text: "Priority support" },
          ]}
          buttonText="Customize & Order"
          highlighted
        />
        <PricingCard
          label="Packages"
          features={[
            { text: "Premium finishes" },
            { text: "VIP onboarding" },
            { text: "Free replacement" },
          ]}
          buttonText="Contact"
          contactOnly
        />
      </div>
    </section>
  );
}

/* ─────────────────────────────────────────────
   FOOTER
───────────────────────────────────────────── */
function Footer() {
  return (
    <footer className="border-t border-white/10 px-6 py-14 max-w-6xl mx-auto">
      <div className="flex flex-col md:flex-row items-center md:items-start justify-between gap-10">
        <div className="flex items-center gap-4">
          <div className="w-20 h-20 rounded-full border-2 border-white flex items-center justify-center flex-shrink-0">
            <span className="text-white font-bold text-3xl leading-none">U</span>
          </div>
          <div>
            <p className="text-white text-[32px] font-bold leading-none">Unitouch</p>
            <p className="text-[22px] font-medium text-[#888888] leading-[1.2] mt-1">
              One Tap. Zero Friction.
            </p>
          </div>
        </div>

        <div className="flex flex-col items-center md:items-end gap-3">
          <p className="text-[11px] font-medium tracking-[0.12em] text-[#666666] uppercase">
            Contact
          </p>
          <a
            href="https://instagram.com"
            target="_blank"
            rel="noopener noreferrer"
            className="text-[22px] font-medium text-white hover:text-[#888888] transition-colors"
          >
            Instagram
          </a>
          <a
            href="https://wa.me/"
            target="_blank"
            rel="noopener noreferrer"
            className="text-[22px] font-medium text-white hover:text-[#888888] transition-colors"
          >
            WhatsApp
          </a>
        </div>
      </div>

      <div className="mt-12 pt-6 border-t border-white/10 text-center">
        <p className="text-[12px] text-[#666666]">
          &copy; {new Date().getFullYear()} Unitouch. All rights reserved.
        </p>
      </div>
    </footer>
  );
}

/* ─────────────────────────────────────────────
   PAGE ROOT
───────────────────────────────────────────── */
export default function Home() {
  return (
    <main className="bg-black min-h-screen">
      <Navbar />
      <Hero />
      <ProblemSection />
      <PitchSection />
      <HowItWorks />
      <UseCases />
      <StatsSection />
      <PricingSection />
      <Footer />
    </main>
  );
}
