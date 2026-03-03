"use client";

import { useState, useEffect } from "react";
import { useParams } from "next/navigation";
import Image from "next/image";
import Link from "next/link";
import {
  Phone,
  Mail,
  Globe,
  Instagram,
  Linkedin,
  Twitter,
  MessageCircle,
  MapPin,
  Building2,
  Download,
  ChevronRight,
} from "lucide-react";
import { supabase } from "@/lib/supabase";
import { UniTouchUser } from "@/types/user";
import { downloadVCard } from "@/lib/vcard";

// ─── Shared Primitives ────────────────────────────────────────────────────────

function FingerprintLogo({ size = 24 }: { size?: number }) {
  const w = Math.round(size * (40 / 44));
  return (
    <svg
      width={w}
      height={size}
      viewBox="0 0 40 44"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
    >
      <path d="M20 2C10 2 2 10 2 20V32C2 38 6 42 12 42" stroke="#fff" strokeWidth="2" strokeLinecap="round" />
      <path d="M20 7C13 7 7 13 7 20V32C7 36 10 39 14 40" stroke="#fff" strokeWidth="2" strokeLinecap="round" />
      <path d="M20 12C16 12 12 16 12 20V32C12 35 15 37 18 38" stroke="#fff" strokeWidth="2" strokeLinecap="round" />
      <path d="M20 17C18 17 17 18.5 17 20V32C17 34 18.5 35 20 35" stroke="#fff" strokeWidth="2" strokeLinecap="round" />
      <path d="M20 2C30 2 38 10 38 20V32C38 38 34 42 28 42" stroke="#fff" strokeWidth="2" strokeLinecap="round" />
      <path d="M20 7C27 7 33 13 33 20V32C33 36 30 39 26 40" stroke="#fff" strokeWidth="2" strokeLinecap="round" />
      <path d="M20 12C24 12 28 16 28 20V32C28 35 25 37 22 38" stroke="#fff" strokeWidth="2" strokeLinecap="round" />
    </svg>
  );
}

function getInitials(name: string) {
  return name
    .split(" ")
    .map((n) => n[0])
    .slice(0, 2)
    .join("")
    .toUpperCase();
}

// ─── Loading Skeleton ─────────────────────────────────────────────────────────

function LoadingSkeleton() {
  return (
    <div
      className="min-h-screen bg-black overflow-x-hidden"
      style={{
        fontFamily: "var(--font-inter), Inter, sans-serif",
        background: "radial-gradient(ellipse at top, #1a1a1a 0%, #000000 60%)",
      }}
    >
      <div className="max-w-sm mx-auto">
        <div className="relative h-32 bg-[#1a1a1a]">
          <div className="absolute -bottom-12 left-1/2 -translate-x-1/2 w-28 h-28 rounded-full bg-[#222] animate-pulse ring-4 ring-black" />
        </div>
        <div className="mt-16 flex flex-col items-center px-5 gap-2 pt-1">
          <div className="w-44 h-6 bg-[#1a1a1a] animate-pulse rounded-lg" />
          <div className="w-36 h-4 bg-[#1a1a1a] animate-pulse rounded-lg" />
        </div>
        <div className="mx-5 mt-6 h-14 bg-[#1a1a1a] animate-pulse rounded-2xl" />
        <div className="flex justify-center gap-4 mt-6 px-5">
          {[1, 2, 3, 4].map((i) => (
            <div key={i} className="flex flex-col items-center gap-1">
              <div className="w-14 h-14 rounded-full bg-[#1a1a1a] animate-pulse" />
              <div className="w-10 h-3 bg-[#1a1a1a] animate-pulse rounded" />
            </div>
          ))}
        </div>
        <div className="px-5 mt-6 flex flex-col gap-3">
          {[1, 2, 3].map((i) => (
            <div key={i} className="h-18 bg-[#111] animate-pulse rounded-2xl" />
          ))}
        </div>
      </div>
    </div>
  );
}

// ─── Not Found ────────────────────────────────────────────────────────────────

function NotFound({ username }: { username: string }) {
  return (
    <div
      className="min-h-screen bg-black flex flex-col items-center justify-center px-6 text-center"
      style={{ fontFamily: "var(--font-inter), Inter, sans-serif" }}
    >
      <div className="opacity-40">
        <FingerprintLogo size={40} />
      </div>
      <h1 className="text-white text-[22px] font-bold mt-6 tracking-[-0.02em]">
        Profile not found
      </h1>
      <p className="text-[#555] text-[15px] mt-2">
        @{username} doesn&apos;t exist yet.
      </p>
      <Link
        href="/"
        className="mt-8 bg-white text-black rounded-full px-8 py-3 text-[15px] font-semibold hover:bg-white/90 active:scale-95 transition-all"
      >
        Get Your Card
      </Link>
    </div>
  );
}

// ─── Main Page ────────────────────────────────────────────────────────────────

export default function ProfilePage() {
  const params = useParams();
  const username = params.username as string;

  const [user, setUser] = useState<UniTouchUser | null>(null);
  const [loading, setLoading] = useState(true);
  const [notFound, setNotFound] = useState(false);

  useEffect(() => {
    if (!username) return;

    async function fetchUser() {
      const { data } = await supabase
        .from("users")
        .select("*")
        .eq("username", username)
        .single();

      if (data) {
        setUser(data as UniTouchUser);
        document.title = `${(data as UniTouchUser).full_name} | Unitouch`;
        const metaDesc = document.querySelector('meta[name="description"]');
        const d = data as UniTouchUser;
        const desc = [d.job_title, d.company_name ? `at ${d.company_name}` : null]
          .filter(Boolean)
          .join(" ");
        if (metaDesc && desc) metaDesc.setAttribute("content", desc);
      } else {
        setNotFound(true);
        document.title = "Profile not found | Unitouch";
      }
      setLoading(false);
    }

    fetchUser();
  }, [username]);

  if (loading) return <LoadingSkeleton />;
  if (notFound || !user) return <NotFound username={username} />;

  // ── Derived data ──────────────────────────────────────────────────────────

  const socialLinks = [
    {
      href: user.phone ? `tel:${user.phone}` : null,
      icon: Phone,
      bg: "bg-[#1a1a1a]",
      border: "border-white/10",
      color: "#ffffff",
      selfTab: true,
      label: "Call",
    },
    {
      href: user.whatsapp_link,
      icon: MessageCircle,
      bg: "bg-[#0a1f0a]",
      border: "border-green-900/30",
      color: "#4ade80",
      selfTab: false,
      label: "WhatsApp",
    },
    {
      href: user.email ? `mailto:${user.email}` : null,
      icon: Mail,
      bg: "bg-[#1a1a1a]",
      border: "border-white/10",
      color: "#ffffff",
      selfTab: true,
      label: "Email",
    },
    {
      href: user.instagram_link,
      icon: Instagram,
      bg: "bg-[#2a1018]",
      border: "border-pink-900/30",
      color: "#f472b6",
      selfTab: false,
      label: "Instagram",
    },
    {
      href: user.linkedin_link,
      icon: Linkedin,
      bg: "bg-[#0a1020]",
      border: "border-blue-900/30",
      color: "#60a5fa",
      selfTab: false,
      label: "LinkedIn",
    },
    {
      href: user.twitter_link,
      icon: Twitter,
      bg: "bg-[#1a1a1a]",
      border: "border-white/10",
      color: "#ffffff",
      selfTab: false,
      label: "Twitter",
    },
    {
      href: user.website_link,
      icon: Globe,
      bg: "bg-[#1a1a1a]",
      border: "border-white/10",
      color: "#ffffff",
      selfTab: false,
      label: "Website",
    },
  ].filter((l) => l.href);

  const displayDomain = user.website_link
    ?.replace(/^https?:\/\//, "")
    .replace(/\/$/, "");

  const connectLinks = [
    user.linkedin_link ? { label: "LinkedIn", href: user.linkedin_link } : null,
    user.instagram_link ? { label: "Instagram", href: user.instagram_link } : null,
  ].filter(Boolean) as { label: string; href: string }[];

  function handleCTA() {
    if (user!.cta_button_link) {
      window.open(user!.cta_button_link, "_blank");
    } else {
      downloadVCard(user!);
    }
  }

  // ── Render ────────────────────────────────────────────────────────────────

  return (
    <div
      className="min-h-screen bg-black overflow-x-hidden"
      style={{
        fontFamily: "var(--font-inter), Inter, sans-serif",
        background: "radial-gradient(ellipse at top, #1a1a1a 0%, #000000 60%)",
      }}
    >
      <div className="max-w-sm mx-auto">

        {/* ── BANNER + AVATAR ── */}
        <div className="relative h-32 bg-linear-to-br from-[#1a1a1a] to-[#0a0a0a]">
          <div className="absolute -bottom-12 left-1/2 -translate-x-1/2">
            {user.profile_image ? (
              <div className="relative w-28 h-28 rounded-full overflow-hidden ring-4 ring-black shrink-0">
                <Image
                  src={user.profile_image}
                  alt={user.full_name}
                  fill
                  className="object-cover"
                  unoptimized
                />
              </div>
            ) : (
              <div className="w-28 h-28 rounded-full bg-[#222] ring-4 ring-black flex items-center justify-center shrink-0">
                <span className="text-white text-3xl font-bold">
                  {getInitials(user.full_name)}
                </span>
              </div>
            )}
          </div>
        </div>

        {/* ── NAME SECTION ── */}
        <div className="mt-16 px-5 text-center pt-1">
          <h1 className="text-white text-2xl font-bold tracking-tight leading-tight">
            {user.full_name}
          </h1>
          {(user.job_title || user.company_name) && (
            <p className="text-[#666] text-[14px] font-medium mt-1.5">
              {[user.job_title, user.company_name].filter(Boolean).join(" · ")}
            </p>
          )}
          {user.address && (
            <div className="flex items-center justify-center gap-1 mt-2">
              <MapPin size={12} color="#444" />
              <span className="text-[#444] text-[13px]">{user.address}</span>
            </div>
          )}
        </div>

        {/* ── SAVE CONTACT BUTTON ── */}
        <div className="mx-5 mt-6">
          <button
            onClick={handleCTA}
            className="relative overflow-hidden text-black rounded-2xl py-4 w-full text-[16px] font-semibold tracking-[-0.01em] active:scale-95 transition-transform"
            style={{
              background:
                "linear-gradient(105deg, #ffffff 40%, #efefef 50%, #ffffff 60%)",
              backgroundSize: "200% 100%",
              animation: "btnShimmer 3s ease-in-out infinite",
            }}
          >
            <span className="flex items-center justify-center gap-2">
              <Download size={18} />
              {user.cta_button_text || "Save Contact"}
            </span>
          </button>
        </div>

        {/* ── SOCIAL ICONS ROW ── */}
        {socialLinks.length > 0 && (
          <div className="flex justify-center gap-4 mt-6 px-5 flex-wrap">
            {socialLinks.map(({ href, icon: Icon, bg, border, color, selfTab, label }) => (
              <div key={label} className="flex flex-col items-center gap-1">
                <a
                  href={href!}
                  aria-label={label}
                  target={selfTab ? "_self" : "_blank"}
                  rel="noopener noreferrer"
                  className={`w-14 h-14 rounded-full ${bg} border ${border} flex items-center justify-center hover:opacity-80 active:scale-95 transition-all`}
                >
                  <Icon size={20} color={color} />
                </a>
                <span className="text-[#555] text-[10px] whitespace-nowrap">{label}</span>
              </div>
            ))}
          </div>
        )}

        {/* ── CONTACT DETAILS ── */}
        <div className="px-5 mt-6 flex flex-col gap-3">
          {user.phone && (
            <a
              href={`tel:${user.phone}`}
              className="bg-[#111] rounded-2xl px-5 py-4 flex items-center gap-4 active:scale-[0.98] transition-transform"
            >
              <Phone size={18} color="#555" className="shrink-0" />
              <div className="min-w-0 flex-1">
                <p className="text-[#555] text-[11px] font-medium uppercase tracking-wider">Phone</p>
                <p className="text-white text-[16px] font-medium mt-0.5 truncate">{user.phone}</p>
              </div>
              <ChevronRight size={16} color="#333" className="shrink-0" />
            </a>
          )}

          {user.email && (
            <a
              href={`mailto:${user.email}`}
              className="bg-[#111] rounded-2xl px-5 py-4 flex items-center gap-4 active:scale-[0.98] transition-transform"
            >
              <Mail size={18} color="#555" className="shrink-0" />
              <div className="min-w-0 flex-1">
                <p className="text-[#555] text-[11px] font-medium uppercase tracking-wider">Email</p>
                <p className="text-white text-[16px] font-medium mt-0.5 truncate">{user.email}</p>
              </div>
              <ChevronRight size={16} color="#333" className="shrink-0" />
            </a>
          )}

          {user.whatsapp_link && (
            <a
              href={user.whatsapp_link}
              target="_blank"
              rel="noopener noreferrer"
              className="bg-[#111] rounded-2xl px-5 py-4 flex items-center gap-4 active:scale-[0.98] transition-transform"
            >
              <MessageCircle size={18} color="#4ade80" className="shrink-0" />
              <div className="min-w-0 flex-1">
                <p className="text-[#555] text-[11px] font-medium uppercase tracking-wider">WhatsApp</p>
                <p className="text-white text-[16px] font-medium mt-0.5 truncate">
                  {user.phone || "Message me"}
                </p>
              </div>
              <ChevronRight size={16} color="#333" className="shrink-0" />
            </a>
          )}

          {user.company_name && (
            <div className="bg-[#111] rounded-2xl px-5 py-4 flex items-center gap-4">
              <Building2 size={18} color="#555" className="shrink-0" />
              <div className="min-w-0 flex-1">
                <p className="text-[#555] text-[11px] font-medium uppercase tracking-wider">Company</p>
                <p className="text-white text-[16px] font-medium mt-0.5 truncate">{user.company_name}</p>
              </div>
            </div>
          )}

          {user.website_link && (
            <a
              href={user.website_link}
              target="_blank"
              rel="noopener noreferrer"
              className="bg-[#111] rounded-2xl px-5 py-4 flex items-center gap-4 active:scale-[0.98] transition-transform"
            >
              <Globe size={18} color="#555" className="shrink-0" />
              <div className="min-w-0 flex-1">
                <p className="text-[#555] text-[11px] font-medium uppercase tracking-wider">Website</p>
                <p className="text-white text-[16px] font-medium mt-0.5 truncate">{displayDomain}</p>
              </div>
              <ChevronRight size={16} color="#333" className="shrink-0" />
            </a>
          )}

          {user.address && (
            <div className="bg-[#111] rounded-2xl px-5 py-4 flex items-center gap-4">
              <MapPin size={18} color="#555" className="shrink-0" />
              <div className="min-w-0 flex-1">
                <p className="text-[#555] text-[11px] font-medium uppercase tracking-wider">Address</p>
                <p className="text-white text-[16px] font-medium mt-0.5">{user.address}</p>
              </div>
            </div>
          )}
        </div>

        {/* ── CONNECT SECTION ── */}
        {connectLinks.length > 0 && (
          <>
            <div className="border-t border-white/5 mx-5 mt-6" />
            <div className="px-5 mt-4">
              <p className="text-[#444] text-[11px] font-medium tracking-widest text-center mb-3 uppercase">
                Also find me on
              </p>
              <div className="flex justify-center gap-3 flex-wrap">
                {connectLinks.map(({ label, href }) => (
                  <a
                    key={label}
                    href={href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="bg-[#111] rounded-xl px-4 py-2 text-white text-[13px] font-medium hover:bg-[#1a1a1a] active:scale-95 transition-all"
                  >
                    {label}
                  </a>
                ))}
              </div>
            </div>
          </>
        )}

        {/* ── FOOTER ── */}
        <div className="mt-10 mb-8 flex flex-col items-center gap-2">
          <Link href="/" className="opacity-30 hover:opacity-50 transition-opacity">
            <FingerprintLogo size={24} />
          </Link>
          <Link href="/" className="text-[#333] text-[12px] hover:text-[#555] transition-colors">
            Powered by Unitouch
          </Link>
        </div>

      </div>
    </div>
  );
}
